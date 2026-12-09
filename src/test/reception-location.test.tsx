import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CopyButton } from "@/components/invite/GuestTools";
import { invitation, mapsPinUrl } from "@/lib/invitation";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const copyVenue = (text: string) => {
  const open = vi.spyOn(window, "open").mockReturnValue(null);
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  render(<CopyButton text={text} />);
  fireEvent.click(screen.getByRole("button", { name: "Copy address" }));
  expect(open).not.toHaveBeenCalled();
  return writeText;
};

describe("venue copy actions", () => {
  it("keeps the confirmed reception pin 13°27'41.8\"N 123°22'41.7\"E in the invitation data", () => {
    expect(invitation.reception.lat).toBeCloseTo(13 + 27 / 60 + 41.8 / 3600, 7);
    expect(invitation.reception.lng).toBeCloseTo(123 + 22 / 60 + 41.7 / 3600, 7);
  });

  it("copies the reception as the exact-pin Maps link so it locates the spot", async () => {
    const writeText = copyVenue(mapsPinUrl(invitation.reception.lat, invitation.reception.lng));
    expect(writeText).toHaveBeenCalledWith(
      "https://www.google.com/maps/search/?api=1&query=13.4616111,123.37825",
    );
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied!" })).toBeInTheDocument());
  });

  it("copies the ceremony as plain venue + address text", async () => {
    const writeText = copyVenue(`${invitation.church.name}, ${invitation.church.address}`);
    expect(writeText).toHaveBeenCalledWith("Salvacion Barangay Chapel, Salvacion, Baao, Camarines Sur");
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied!" })).toBeInTheDocument());
  });
});
