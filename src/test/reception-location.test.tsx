import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CopyButton } from "@/components/invite/GuestTools";
import { invitation } from "@/lib/invitation";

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
  it("keeps the reception at Plus Code F96H+W3J (13.4623281, 123.3776281)", () => {
    expect(invitation.reception.address).toBe("F96H+W3J, Baao, Camarines Sur");
    expect(invitation.reception.lat).toBeCloseTo(13.4623281, 7);
    expect(invitation.reception.lng).toBeCloseTo(123.3776281, 7);
  });

  it("copies the reception as its exact pin coordinates so Maps lands on the spot", async () => {
    const writeText = copyVenue(`${invitation.reception.lat}, ${invitation.reception.lng}`);
    expect(writeText).toHaveBeenCalledWith("13.4623281, 123.3776281");
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied!" })).toBeInTheDocument());
  });

  it("copies the ceremony as plain venue + address text", async () => {
    const writeText = copyVenue(`${invitation.church.name}, ${invitation.church.address}`);
    expect(writeText).toHaveBeenCalledWith("Salvacion Barangay Chapel, Salvacion, Baao, Camarines Sur");
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied!" })).toBeInTheDocument());
  });
});
