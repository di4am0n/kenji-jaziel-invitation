import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CopyButton } from "@/components/invite/GuestTools";
import { invitation, mapsPinUrl } from "@/lib/invitation";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("reception location", () => {
  it("uses the confirmed 13°27'41.8\"N 123°22'41.7\"E pin", () => {
    expect(invitation.reception.lat).toBeCloseTo(13 + 27 / 60 + 41.8 / 3600, 7);
    expect(invitation.reception.lng).toBeCloseTo(123 + 22 / 60 + 41.7 / 3600, 7);
    const url = new URL(mapsPinUrl(invitation.reception.lat, invitation.reception.lng));
    expect(url.searchParams.get("query")).toBe("13.4616111,123.37825");
  });

  it("opens the reception pin immediately and copies the address with its link", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const url = mapsPinUrl(invitation.reception.lat, invitation.reception.lng);
    const address = `${invitation.reception.name}, ${invitation.reception.address}`;
    render(<CopyButton text={address} openUrl={url} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy address" }));
    expect(open).toHaveBeenCalledWith(url, "_blank", "noopener,noreferrer");
    expect(writeText).toHaveBeenCalledWith(`${address}\n${url}`);
    const openOrder = open.mock.invocationCallOrder[0];
    const copyOrder = writeText.mock.invocationCallOrder[0];
    if (openOrder === undefined || copyOrder === undefined) throw new Error("Both guest actions must run");
    expect(openOrder).toBeLessThan(copyOrder);
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied!" })).toBeInTheDocument());
  });

  it("keeps ceremony copying address-only without opening a map", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const address = `${invitation.church.name}, ${invitation.church.address}`;
    render(<CopyButton text={address} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy address" }));
    expect(open).not.toHaveBeenCalled();
    expect(writeText).toHaveBeenCalledWith(address);
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied!" })).toBeInTheDocument());
  });
});