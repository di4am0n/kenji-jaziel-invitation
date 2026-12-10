import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import kenjiCutout from "@/assets/kenji-cutout.png.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { Church, MapPin, PartyPopper, CalendarHeart, Clock, ExternalLink } from "lucide-react";

import teddy from "@/assets/teddy.png";
import balloon from "@/assets/balloon.png";
import { EnvelopeIntro } from "@/components/invite/EnvelopeIntro";
import { MusicToggle } from "@/components/invite/MusicToggle";
import { Rsvp } from "@/components/invite/Rsvp";
import { AddToCalendar, CopyButton, Countdown, CountdownPill } from "@/components/invite/GuestTools";
import {
  Cloud,
  CrossDivider,
  LaurelCrest,
  SectionTitle,
  Star,
  StarDivider,
  Tappable,
} from "@/components/invite/Decor";
import { invitation as inv } from "@/lib/invitation";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "You're invited to Kenji Jaziel's Christening" },
      {
        name: "description",
        content: "Come celebrate Kenji Jaziel's Christening — date, time, church, reception, godparents, gift guide and RSVP.",
      },
      { property: "og:title", content: "You're invited to Kenji Jaziel's Christening" },
      {
        property: "og:description",
        content: "A little blessing. My special day. Tap to open your invitation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <EnvelopeIntro />
      <main className="invitation-story relative isolate overflow-hidden">
        <AmbientStardust />
        <Who />
        <What />
        <When />
        <Where />
        <Why />
        <Godparents />
        <Gifts />
        <Rsvp />
        <Closing />
      </main>
      <MusicToggle />
    </>
  );
}

/** Kenji's transparent cutout — no frame, no background, just a soft glow */
function AmbientStardust() {
  return (
    <div className="ambient-stardust pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => <span key={i} />)}
    </div>
  );
}

function PhotoArch() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -inset-6 rounded-full bg-sky-soft/70 blur-3xl" />
      <img
        src={kenjiCutout.url}
        alt={`Baby ${inv.firstName}`}
        width={678}
        height={1000}
        className="relative mx-auto w-full drop-shadow-[0_18px_30px_rgba(30,64,120,0.35)]"
      />
    </div>
  );
}

const pillPrimary =
  "inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft ring-1 ring-gold/70 transition-transform hover:-translate-y-0.5";
const pillGhost =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/30 bg-cream/70 px-6 py-3 text-sm font-medium text-primary backdrop-blur-sm transition-transform hover:-translate-y-0.5";

/* ---------- WHO ---------- */
function Who() {
  return (
    <section id="who" className="relative px-5 pb-16 pt-10 sm:pt-16">
      <Cloud className="-left-10 top-4 w-40 opacity-90 sm:w-56" />
      <Cloud className="-right-12 top-24 w-44 opacity-90 sm:w-64" />
      <Star className="absolute left-6 top-32 h-5 w-5 animate-twinkle" />
      <Star className="absolute right-10 top-8 h-6 w-6 animate-twinkle [animation-delay:1s]" />
      <Star className="absolute right-6 top-[55%] h-5 w-5 animate-twinkle [animation-delay:2s]" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
        <div className="animate-rise text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary sm:text-base">You're invited to</p>
          <p className="mt-1 font-display text-3xl font-semibold uppercase tracking-wide text-primary sm:text-4xl">
            My Christening
          </p>
          <StarDivider className="mt-4" />
          <p className="mt-4 italic text-foreground">A little blessing. My special day.</p>
          <h1 className="mt-3 text-7xl font-semibold uppercase leading-[0.9] tracking-wide text-primary sm:text-8xl">
            {inv.firstName}
            <br />
            {inv.lastName}
          </h1>
          <div className="mt-5 flex items-center justify-center gap-2 text-gold-deep" aria-hidden="true">
            <span className="text-2xl">∽</span>
            <Star className="h-6 w-6" />
            <span className="text-2xl">∽</span>
          </div>
          <CountdownPill className="mt-5" />
        </div>

        <div className="relative mx-auto w-full max-w-[16rem] sm:max-w-sm">
          <PhotoArch />
          <Tappable label="Tap the balloon for a sparkle" className="absolute -right-6 -top-6 w-14 sm:-right-14 sm:w-20">
            <img src={balloon} alt="" width={303} height={800} className="w-full animate-float" />
          </Tappable>
          <Tappable label="Tap the teddy for a sparkle" className="absolute -bottom-6 -right-8 w-36 sm:-right-20 sm:w-48">
            <img src={teddy} alt="" width={678} height={800} className="w-full drop-shadow-lg" />
          </Tappable>
          <Cloud className="-bottom-10 -left-12 w-44 sm:w-52" />
        </div>
      </div>

      <p className="relative mt-16 text-center text-xl text-primary sm:text-2xl">
        Come celebrate my Christening with me!
      </p>

      <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
        <a href="#what" className={pillPrimary}>
          See the details <span aria-hidden="true">↓</span>
        </a>
        <a href="#rsvp" className={pillGhost}>
          RSVP
        </a>
      </div>

      {/* Little message */}
      <div className="reveal keepsake-note relative mx-auto mt-20 max-w-xl px-6 pb-10 pt-14 text-center sm:px-10">
        <img
          src={teddy}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={678}
          height={800}
          className="absolute -left-4 -top-14 w-20 sm:-left-10 sm:w-24"
        />
        <span aria-hidden="true" className="monogram-seal absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full font-display text-2xl font-semibold text-primary">KJ</span>
        <h2 className="text-4xl font-medium leading-tight text-primary sm:text-5xl">A little message from me</h2>
        <CrossDivider className="mt-3" />
        <p className="mt-5 leading-relaxed text-foreground">
          Hi, my dear family and friends! I'm {inv.fullName}, and I'm inviting you to share a very special day as I
          receive the blessing of baptism.
        </p>
        <p className="mt-3 leading-relaxed text-foreground">
          Please join Mama, Papa and me for a celebration filled with faith, love and happy memories.
        </p>
      </div>
    </section>
  );
}

/* ---------- WHAT ---------- */
function What() {
  return (
    <section id="what" className="storybook-band relative bg-sky-soft px-5 py-20">
      <Cloud className="-right-14 top-6 w-40 sm:w-56" />
      <Star className="absolute left-8 top-10 h-5 w-5 animate-twinkle" />
      <div className="reveal relative mx-auto max-w-3xl">
        <SectionTitle eyebrow="What" title="My Christening" subtitle="A day of faith, love and family." />
        <div className="keepsake-booklet relative mt-10 grid sm:grid-cols-2">
          <BookletPage chapter="I" icon={<Church className="h-9 w-9" />} title="Baptism Ceremony">
            I'll receive the sacrament of baptism, surrounded by the people I love most.
          </BookletPage>
          <BookletPage chapter="II" icon={<PartyPopper className="h-9 w-9" />} title="Reception to follow">
            After the ceremony, let's celebrate together with food, laughter and happy memories.
          </BookletPage>
        </div>
      </div>
    </section>
  );
}

function BookletPage({ chapter, icon, title, children }: { chapter: string; icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <article className="booklet-page relative flex min-w-0 flex-col px-8 pb-8 pt-9 sm:px-9 sm:pb-10 sm:pt-11">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium uppercase text-muted-foreground">Part {chapter}</p>
        <span aria-hidden="true" className="font-display text-sm italic text-gold-deep">KJ</span>
      </div>
      <div aria-hidden="true" className="booklet-emblem mt-6 flex h-16 w-16 items-center justify-center text-primary">{icon}</div>
      <h3 className="mt-5 text-3xl font-semibold leading-tight text-primary">{title}</h3>
      <div aria-hidden="true" className="my-5 flex items-center gap-3">
        <span className="h-px w-12 bg-gold-deep/50" />
        <Star className="h-3 w-3 text-gold-deep" />
        <span className="h-px flex-1 bg-gold-deep/25" />
      </div>
      <p className="text-sm leading-relaxed text-foreground">{children}</p>
      <span aria-hidden="true" className="mt-7 text-right font-display text-sm italic text-muted-foreground">{chapter === "I" ? "01" : "02"}</span>
    </article>
  );
}

/* ---------- WHEN ---------- */
function When() {
  return (
    <section id="when" className="relative px-5 py-16">
      <img
        src={balloon}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={303}
        height={800}
        className="pointer-events-none absolute right-4 top-8 w-12 animate-float sm:right-[12%] sm:w-16"
      />
      <Cloud className="-left-12 bottom-6 w-40 sm:w-56" />
      <div className="reveal relative mx-auto max-w-xl">
        <SectionTitle eyebrow="When" title="Save the date" />
        <div className="keepsake-ticket relative mt-10 px-5 py-8 sm:px-8">
          <div className="ticket-countdown pb-7">
            <Countdown />
          </div>
          <div className="ticket-perforation relative my-1" aria-hidden="true" />
          <div className="pt-7 text-center">
            <CalendarHeart className="mx-auto h-9 w-9 text-gold-deep" aria-hidden="true" />
            <p className="mt-3 text-2xl font-bold text-primary sm:text-3xl">{inv.date}</p>
            <div className="mx-auto my-6 h-px w-24 bg-linear-to-r from-transparent via-gold-deep to-transparent" />
            <div className="grid gap-6 sm:grid-cols-2">
              <TimeRow label="Ceremony" value={inv.ceremonyTime} />
              <TimeRow label="Reception" value={inv.reception.time} />
            </div>
            <div className="mt-8">
              <p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">Add to your calendar</p>
              <AddToCalendar />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimeRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
        <Clock className="h-4 w-4" aria-hidden="true" />
        {label}
      </span>
      <span className="text-lg font-bold text-primary">{value}</span>
    </div>
  );
}

/* ---------- WHERE ---------- */
function Where() {
  return (
    <section id="where" className="storybook-band relative bg-sky-soft px-5 py-20">
      <Cloud className="-right-10 top-10 w-36 sm:w-52" />
      <Star className="absolute left-5 top-6 h-5 w-5 animate-twinkle" />
      <div className="reveal relative mx-auto max-w-xl">
        <SectionTitle eyebrow="Where" title="Celebrate with me" />
        <div className="mt-10">
          <VenueBlock
            icon={<Church className="h-7 w-7" />}
            label="Ceremony"
            name={inv.church.name}
            address={inv.church.address}
            time={inv.ceremonyTime}
          />
          <div className="my-7 flex items-center gap-3">
            <span className="h-px flex-1 bg-gold-deep/40" aria-hidden="true" />
            <span className="font-display text-xl italic text-primary">Reception to follow</span>
            <span className="h-px flex-1 bg-gold-deep/40" aria-hidden="true" />
          </div>
          <VenueBlock
            icon={<PartyPopper className="h-7 w-7" />}
            label="Reception"
            name={inv.reception.name}
            address={inv.reception.address}
            time={inv.reception.time}
            copyText={inv.reception.name}
            reception
          />
        </div>
      </div>
    </section>
  );
}

function VenueBlock({
  icon,
  label,
  name,
  address,
  time,
  copyText,
  reception = false,
}: {
  icon: React.ReactNode;
  label: string;
  name: string;
  address: string;
  time: string;
  copyText?: string;
  reception?: boolean;
}) {
  const small =
    "inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-primary/25 bg-cream px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-secondary";
  return (
    <article aria-label={`${label} venue`} className={cn("venue-pass relative rounded-lg border border-gold-deep/40 text-left shadow-soft", reception ? "venue-pass-reception sm:ml-6" : "bg-cream sm:mr-6")}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold-deep/25 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-deep/40 bg-cream text-primary" aria-hidden="true">{icon}</span>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">{label}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-cream px-3 py-1.5 text-xs font-semibold text-primary">
          <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />{time}
        </span>
      </div>
      <div className="px-5 pb-5 pt-5 sm:px-6">
        <h3 className="font-display text-3xl font-semibold leading-tight text-primary">{name}</h3>
        <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-foreground">
          <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
          <span>{address}</span>
        </p>
      </div>
      <div className="border-t border-dashed border-gold-deep/40 px-5 py-4 sm:px-6">
          <CopyButton text={copyText ?? `${name}, ${address}`} className={small} />
      </div>
    </article>
  );
}

/* ---------- WHY ---------- */
function Why() {
  return (
    <section id="why" className="relative px-5 py-16">
      <Cloud className="-left-10 top-8 w-40 sm:w-56" />
      <Star className="absolute right-8 top-12 h-6 w-6 animate-twinkle" />
      <div className="reveal relative mx-auto max-w-xl">
        <SectionTitle
          eyebrow="Why"
          title="A gift from above"
          subtitle="We're giving thanks for this little blessing and welcoming him into the faith — and we'd love you there."
        />
        <figure className="relative mx-auto mt-10 max-w-md text-center sm:mt-12">
          <div aria-hidden="true" className="mx-auto mb-7 flex w-40 items-center justify-center gap-3">
            <span className="h-px flex-1 bg-gold-deep/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-deep" />
            <span className="h-px flex-1 bg-gold-deep/60" />
          </div>
          <blockquote className="font-display text-3xl font-medium italic leading-snug text-primary sm:text-4xl">
            “{inv.verse.text}”
          </blockquote>
          <figcaption className="mt-5 text-xs font-medium uppercase text-muted-foreground">
            {inv.verse.ref}
          </figcaption>
          <div aria-hidden="true" className="mx-auto mt-7 flex w-40 items-center justify-center gap-3">
            <span className="h-px flex-1 bg-gold-deep/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-deep" />
            <span className="h-px flex-1 bg-gold-deep/60" />
          </div>
        </figure>
      </div>
    </section>
  );
}

/* ---------- GODPARENTS ---------- */
function Godparents() {
  return (
    <section id="godparents" className="storybook-band relative bg-sky-soft px-5 py-20">
      <Cloud className="-right-12 top-4 w-40 sm:w-60" />
      <Star className="absolute left-6 top-14 h-5 w-5 animate-twinkle" />
      <div className="reveal relative mx-auto max-w-4xl">
        <SectionTitle eyebrow="With love" title="My Godparents" subtitle="Chosen with love to guide me in faith." />
        <div className="mt-14 grid gap-12 md:grid-cols-2">
          <NameList title="Ninongs" subtitle="Godfathers" names={inv.godfathers} tilt="left" />
          <NameList title="Ninangs" subtitle="Godmothers" names={inv.godmothers} tilt="right" />
        </div>
        <AttireCard />
        <Tappable label="Tap the teddy for a sparkle" className="mx-auto mt-8 block w-28 sm:w-32">
          <img src={teddy} alt="" loading="lazy" width={678} height={800} className="w-full" />
        </Tappable>
      </div>
    </section>
  );
}

function NameList({
  title,
  subtitle,
  names,
  tilt,
}: {
  title: string;
  subtitle: string;
  names: string[];
  tilt: "left" | "right";
}) {
  return (
    <div
      className={cn(
        "note-paper relative rounded-[1.5rem] px-5 pb-7 pt-9 shadow-soft ring-1 ring-gold-deep/25 transition-transform duration-500 ease-out sm:px-7",
        tilt === "left" ? "-rotate-[0.9deg] hover:rotate-0" : "rotate-[0.9deg] hover:rotate-0",
      )}
    >
      {/* washi tape holding the note in place */}
      <span
        aria-hidden="true"
        className="washi-tape absolute -top-3.5 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-3 rounded-[3px] sm:w-32"
      />
      <div className="text-center">
        <h3 className="text-3xl font-semibold text-primary sm:text-4xl">{title}</h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">{subtitle}</p>
      </div>
      <StarDivider className="mt-3" />
      <ul className="mt-2">
        {names.map((n) => (
          <li
            key={n}
            className="border-b border-gold-deep/20 py-3 text-center font-display text-xl font-semibold text-primary last:border-b-0 sm:text-2xl"
          >
            {n}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- ATTIRE PALETTE ---------- */
function AttireCard() {
  return (
    <div className="mx-auto mt-12 max-w-2xl">
      <div className="text-center">
        <h3 className="text-3xl font-semibold text-primary sm:text-4xl">Attire &amp; Color Palette</h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
          For my Ninongs &amp; Ninangs
        </p>
      </div>
      <StarDivider className="mt-3" />
      <div className="mt-5 flex items-center justify-center gap-2.5 sm:gap-3.5">
        {inv.attire.palette.map((c, i) => (
          <AttireSwatch key={c.name} name={c.name} tone={swatchTones[i] ?? "attire-baby-blue"} />
        ))}
      </div>
    </div>
  );
}

const swatchTones = ["attire-baby-blue", "attire-powder-blue", "attire-dusty-blue", "attire-deep-navy"];

function AttireSwatch({ name, tone }: { name: string; tone: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={name}
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setOpen(true); }}
          onPointerLeave={(event) => { if (event.pointerType === "mouse") setOpen(false); }}
          className={cn("swatch-relief h-12 w-12 shrink-0 rounded-full p-0 transition-transform hover:-translate-y-1 focus-visible:-translate-y-1 sm:h-16 sm:w-16", tone)}
        />
      </PopoverTrigger>
      <PopoverContent side="bottom" sideOffset={12} onOpenAutoFocus={(event) => event.preventDefault()} className="w-auto rounded-full border-gold/50 px-4 py-2 text-xs font-medium text-primary shadow-soft">
        {name}
      </PopoverContent>
    </Popover>
  );
}

/* ---------- GIFTS ---------- */
function Gifts() {
  return (
    <section id="gifts" className="relative px-5 py-16">
      <Tappable
        label="Tap the balloon for a sparkle"
        className="absolute right-4 top-6 z-10 w-12 sm:right-[10%] sm:w-16"
      >
        <img src={balloon} alt="" loading="lazy" width={303} height={800} className="w-full animate-float" />
      </Tappable>
      <Cloud className="-left-12 top-16 w-36 sm:w-52" />
      <div className="reveal relative mx-auto max-w-5xl">
        <SectionTitle eyebrow="Gifts" title="A little gift guide" />
        <p className="mx-auto mt-4 max-w-lg text-center text-base leading-relaxed text-foreground sm:text-lg">
          Your presence and prayers are the sweetest gifts! If you would like to bring a little something for me, here
          are a few ideas:
        </p>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-6">
          {inv.gifts.map((g) => (
            <li
              key={g.label}
              className="gift-foil group arch-soft relative bg-gold-gradient p-[2px] shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow"
            >
              <div className="gift-paper arch-soft relative flex h-full flex-col items-center bg-cream px-3 pb-5 pt-8 text-center">
                <Star className="absolute -top-4 left-1/2 h-7 w-7 -translate-x-1/2" />
                <img
                  src={g.img}
                  alt={g.label}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="aspect-square w-full object-contain transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105"
                />
                <span className="mt-2 text-sm font-medium leading-snug text-primary sm:text-base">{g.label}</span>
                {g.link && (
                  <a
                    href={g.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-primary/25 px-3.5 py-1.5 text-xs font-medium text-primary hover:bg-secondary"
                  >
                    See ideas <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-10 max-w-md text-center text-base text-foreground sm:text-lg">
          Please don't feel obliged — a hug and your love are more than enough.
        </p>
      </div>
    </section>
  );
}

/* ---------- CLOSING ---------- */
function Closing() {
  return (
    <footer className="relative px-5 pb-28 pt-14 text-center">
      <Cloud className="-right-10 bottom-4 w-40 sm:w-56" />
      <LaurelCrest />
      <p className="mt-4 font-display text-2xl text-primary">With little hugs, {inv.fullName}</p>
      <p className="mt-2 font-display text-lg text-foreground">Together with Mama & Papa, {inv.parents}</p>
      <p className="mt-6 font-display text-3xl italic text-primary sm:text-4xl">I can't wait to celebrate with you!</p>
      <a href="#who" className={`relative mt-8 ${pillGhost}`}>
        <span aria-hidden="true">↑</span> Back to top
      </a>
    </footer>
  );
}
