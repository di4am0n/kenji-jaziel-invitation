import { useState } from "react";
import { MessageCircle, MessageSquareText, Minus, Plus } from "lucide-react";
import { invitation as inv } from "@/lib/invitation";
import { buildRsvpMessage, smsUrl, whatsappUrl } from "@/lib/guest-tools";
import { cn } from "@/lib/utils";
import { Cloud, SectionTitle, Star } from "./Decor";

export function Rsvp() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState(true);
  const [guests, setGuests] = useState(1);
  const [note, setNote] = useState("");

  const message = buildRsvpMessage({ name, attending, guests, note, babyName: inv.fullName, date: inv.date });
  const field =
    "mt-1.5 w-full rounded-2xl border border-border bg-cream px-4 py-3 text-base text-primary placeholder:text-muted-foreground/70 outline-none focus:border-ring focus:ring-2 focus:ring-ring/40";
  const choice = (on: boolean) =>
    cn(
      "min-h-12 flex-1 rounded-2xl border px-3 py-2.5 text-sm font-medium transition-colors",
      on ? "border-primary bg-primary text-primary-foreground shadow-soft" : "border-border bg-cream text-primary hover:bg-secondary",
    );

  return (
    <section id="rsvp" className="relative bg-sky-soft px-5 py-16">
      <Cloud className="-right-12 top-6 w-40 sm:w-56" />
      <Star className="absolute left-6 top-12 h-5 w-5 animate-twinkle" />
      <div className="reveal relative mx-auto max-w-xl">
        <SectionTitle eyebrow="RSVP" title="Will you join me?" subtitle={inv.rsvp.deadline} />

        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-10 rounded-[2rem] border border-cream/80 bg-cream/70 p-6 shadow-glow backdrop-blur-xl sm:p-8"
        >
          <label className="block text-sm font-medium text-primary">
            Your name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              placeholder="e.g. Tita Maria & family"
              className={field}
            />
          </label>

          <fieldset className="mt-5">
            <legend className="text-sm font-medium text-primary">Will you be there?</legend>
            <div className="mt-1.5 flex gap-2">
              <button type="button" aria-pressed={attending} onClick={() => setAttending(true)} className={choice(attending)}>
                Joyfully attending
              </button>
              <button type="button" aria-pressed={!attending} onClick={() => setAttending(false)} className={choice(!attending)}>
                Sadly can't make it
              </button>
            </div>
          </fieldset>

          {attending && (
            <div className="mt-5">
              <p className="text-sm font-medium text-primary" id="guests-label">
                Number of guests
              </p>
              <div className="mt-1.5 flex items-center gap-3" role="group" aria-labelledby="guests-label">
                <button
                  type="button"
                  aria-label="One less guest"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-cream text-primary hover:bg-secondary"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-display text-3xl font-semibold text-primary" aria-live="polite">
                  {guests}
                </span>
                <button
                  type="button"
                  aria-label="One more guest"
                  onClick={() => setGuests((g) => Math.min(10, g + 1))}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-cream text-primary hover:bg-secondary"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          <label className="mt-5 block text-sm font-medium text-primary">
            A little message for {inv.firstName} <span className="font-normal text-muted-foreground">(optional)</span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              placeholder="Sending love and blessings!"
              className={cn(field, "resize-none")}
            />
          </label>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href={whatsappUrl(inv.rsvp.whatsapp, message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-soft ring-1 ring-gold/70 transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send via WhatsApp
            </a>
            <a
              href={smsUrl(inv.rsvp.phone, message)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary/30 bg-cream px-5 py-3 text-sm font-medium text-primary transition-transform hover:-translate-y-0.5"
            >
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              Send a text
            </a>
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Your reply opens ready to send — just tap send.
          </p>
        </form>
      </div>
    </section>
  );
}
