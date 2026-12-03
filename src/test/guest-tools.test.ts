import { describe, expect, it } from "vitest";
import { buildRsvpMessage, getCountdown, googleCalendarUrl, smsUrl, whatsappUrl } from "@/lib/guest-tools";

const start = new Date("2026-12-27T10:00:00+08:00");
const end = new Date("2026-12-27T15:00:00+08:00");

describe("countdown", () => {
  it("counts days, hours, minutes and seconds until the ceremony", () => {
    const now = new Date("2026-12-25T08:30:15+08:00");
    expect(getCountdown(start, end, now)).toEqual({ status: "upcoming", days: 2, hours: 1, minutes: 29, seconds: 45 });
  });
  it("says it's the day during the celebration and past afterwards", () => {
    expect(getCountdown(start, end, new Date("2026-12-27T12:00:00+08:00")).status).toBe("today");
    expect(getCountdown(start, end, new Date("2026-12-27T16:00:00+08:00")).status).toBe("past");
  });
});

describe("guest links", () => {
  it("adds the event to Google Calendar in UTC", () => {
    const url = googleCalendarUrl({ title: "Christening", start, end, details: "", location: "" });
    expect(new URL(url).searchParams.get("dates")).toBe("20261227T020000Z/20261227T070000Z");
  });
  it("lets guests pick a WhatsApp contact when no RSVP number is set", () => {
    expect(whatsappUrl("", "Hi")).toBe("https://wa.me/?text=Hi");
    expect(whatsappUrl("+63 917 123 4567", "Hi")).toBe("https://wa.me/639171234567?text=Hi");
  });
  it("includes the guest count only when attending", () => {
    const base = { name: "Ana", guests: 3, note: "", babyName: "Kenji", date: "Sunday" };
    expect(buildRsvpMessage({ ...base, attending: true })).toContain("Number of guests: 3");
    expect(buildRsvpMessage({ ...base, attending: false })).not.toContain("Number of guests");
  });
});

import { invitation } from "@/lib/invitation";
describe("RSVP numbers", () => {
  it("sends texts and WhatsApp replies to their own numbers", () => {
    expect(smsUrl(invitation.rsvp.phone, "Hi")).toBe("sms:+639381825113?&body=Hi");
    expect(whatsappUrl(invitation.rsvp.whatsapp, "Hi")).toBe("https://wa.me/639630953851?text=Hi");
  });
});
