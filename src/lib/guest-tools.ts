// Pure helpers for guest actions: countdown, calendar, RSVP links.

export type CountdownStatus = "upcoming" | "today" | "past";

export function getCountdown(start: Date, end: Date, now: Date) {
  const diff = Math.max(0, start.getTime() - now.getTime());
  const status: CountdownStatus =
    now < start ? "upcoming" : now <= end ? "today" : "past";
  return {
    status,
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
  };
}

type CalendarEvent = {
  title: string;
  start: Date;
  end: Date;
  details: string;
  location: string;
};

/** 2026-12-27T02:00:00.000Z -> 20261227T020000Z */
export function toCalendarStamp(d: Date) {
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function googleCalendarUrl(e: CalendarEvent) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${toCalendarStamp(e.start)}/${toCalendarStamp(e.end)}`,
    details: e.details,
    location: e.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function icsEscape(s: string) {
  return s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
}

export function buildIcs(e: CalendarEvent, uid = "christening-invite") {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Christening Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${uid}@invitation`,
    `DTSTAMP:${toCalendarStamp(new Date())}`,
    `DTSTART:${toCalendarStamp(e.start)}`,
    `DTEND:${toCalendarStamp(e.end)}`,
    `SUMMARY:${icsEscape(e.title)}`,
    `DESCRIPTION:${icsEscape(e.details)}`,
    `LOCATION:${icsEscape(e.location)}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsEscape(e.title)} is tomorrow`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function buildRsvpMessage(r: {
  name: string;
  attending: boolean;
  guests: number;
  note: string;
  babyName: string;
  date: string;
}) {
  const who = r.name.trim() || "[your name]";
  const base = r.attending
    ? `Hi! This is ${who}. We're happy to confirm we'll be at ${r.babyName}'s Christening on ${r.date}. Number of guests: ${r.guests}.`
    : `Hi! This is ${who}. Sadly we can't make it to ${r.babyName}'s Christening on ${r.date}, but we're sending our love and prayers.`;
  const note = r.note.trim();
  return note ? `${base}\n\n${note}` : base;
}

export function whatsappUrl(phone: string, text: string) {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function smsUrl(phone: string, text: string) {
  const num = phone.replace(/[^\d+]/g, "");
  return `sms:${num ? `+${num.replace(/^\+/, "")}` : ""}?&body=${encodeURIComponent(text)}`;
}
