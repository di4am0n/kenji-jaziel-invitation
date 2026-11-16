import { useEffect, useState } from "react";
import { CalendarPlus, Check, Copy, Download } from "lucide-react";
import { invitation as inv } from "@/lib/invitation";
import { buildIcs, getCountdown, googleCalendarUrl } from "@/lib/guest-tools";
import { cn } from "@/lib/utils";

function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

function useEventCountdown() {
  const now = useNow();
  return now === null ? null : getCountdown(new Date(inv.startsAt), new Date(inv.endsAt), new Date(now));
}

export function Countdown() {
  const c = useEventCountdown();
  if (c && c.status !== "upcoming") {
    return (
      <p className="rounded-2xl border border-gold/60 bg-cream/70 px-5 py-4 text-center font-display text-2xl italic text-primary">
        {c.status === "today" ? "Today is my special day!" : "Thank you for celebrating with me!"}
      </p>
    );
  }
  const units = [
    { label: "Days", value: c?.days },
    { label: "Hours", value: c?.hours },
    { label: "Mins", value: c?.minutes },
    { label: "Secs", value: c?.seconds },
  ];
  return (
    <div role="timer" aria-label="Countdown to the christening" className="grid grid-cols-4 gap-2 sm:gap-3">
      {units.map((u) => (
        <div
          key={u.label}
          className="rounded-2xl border border-gold/60 bg-cream/70 px-1 py-3 text-center shadow-soft backdrop-blur-sm"
        >
          <span className="block font-display text-4xl font-semibold tabular-nums leading-none text-primary sm:text-5xl">
            {u.value === undefined ? "--" : String(u.value).padStart(2, "0")}
          </span>
          <span className="mt-1 block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function CountdownPill({ className }: { className?: string }) {
  const c = useEventCountdown();
  const text = !c
    ? "Counting down to my big day"
    : c.status === "today"
      ? "Today is the day!"
      : c.status === "past"
        ? "Thank you for celebrating!"
        : c.days > 0
          ? `${c.days} ${c.days === 1 ? "day" : "days"} to go`
          : `${c.hours}h ${c.minutes}m to go`;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-gold/70 bg-cream/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary shadow-soft",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gold-deep" aria-hidden="true" />
      {text}
    </span>
  );
}

const calendarEvent = () => ({
  title: `${inv.fullName}'s Christening`,
  start: new Date(inv.startsAt),
  end: new Date(inv.endsAt),
  details: `Ceremony at ${inv.ceremonyTime} — ${inv.church.name}, ${inv.church.address}.\nReception at ${inv.reception.time} — ${inv.reception.name}, ${inv.reception.address}.`,
  location: `${inv.church.name}, ${inv.church.address}`,
});

export function AddToCalendar() {
  const downloadIcs = () => {
    const blob = new Blob([buildIcs(calendarEvent())], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${inv.firstName.toLowerCase()}-christening.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const btn =
    "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-transform hover:-translate-y-0.5";
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={googleCalendarUrl(calendarEvent())}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(btn, "bg-primary text-primary-foreground shadow-soft")}
      >
        <CalendarPlus className="h-4 w-4" aria-hidden="true" />
        Google Calendar
      </a>
      <button type="button" onClick={downloadIcs} className={cn(btn, "border border-primary/30 bg-cream text-primary")}>
        <Download className="h-4 w-4" aria-hidden="true" />
        Apple / Outlook
      </button>
    </div>
  );
}

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button type="button" onClick={copy} className={className} aria-live="polite">
      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
      {copied ? "Copied!" : "Copy address"}
    </button>
  );
}
