import { describe, expect, it } from "vitest";
import { invitation } from "@/lib/invitation";
import { getCountdown, toCalendarStamp } from "@/lib/guest-tools";

// The countdown and calendar links must follow the date shown on the page.
describe("invitation event date", () => {
  const start = new Date(invitation.startsAt);
  const end = new Date(invitation.endsAt);

  it("starts on Saturday, January 9, 2027 at 9:30 AM Philippine time", () => {
    expect(toCalendarStamp(start)).toBe("20270109T013000Z"); // 09:30 +08:00
    expect(start.getTime()).toBe(new Date("2027-01-09T09:30:00+08:00").getTime());
    expect(invitation.date).toBe("Saturday, JANUARY 9, 2027");
    expect(invitation.ceremonyTime).toBe("9:30 AM");
  });

  it("ends the same day, after the 12:00 NN reception", () => {
    expect(toCalendarStamp(end)).toBe("20270109T090000Z"); // 17:00 +08:00
    expect(end.getTime()).toBeGreaterThan(start.getTime());
    expect(invitation.reception.time).toBe("12:00 NN");
  });

  it("counts down as upcoming before the day and as past after it", () => {
    expect(getCountdown(start, end, new Date("2026-11-20T09:55:00+08:00")).status).toBe(
      "upcoming",
    );
    expect(getCountdown(start, end, new Date("2027-01-09T10:00:00+08:00")).status).toBe(
      "today",
    );
    expect(getCountdown(start, end, new Date("2027-01-10T09:00:00+08:00")).status).toBe("past");
  });
});
