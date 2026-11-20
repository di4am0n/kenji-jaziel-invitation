import kenjiPhoto from "@/assets/kenji-portrait.jpg.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { Church, MapPin, PartyPopper, CalendarHeart, Clock, Navigation, ExternalLink } from "lucide-react";

import teddy from "@/assets/teddy.png";
import balloon from "@/assets/balloon.png";
import { EnvelopeIntro } from "@/components/invite/EnvelopeIntro";
import { MusicToggle } from "@/components/invite/MusicToggle";
import { Rsvp } from "@/components/invite/Rsvp";
import { AddToCalendar, CopyButton, Countdown, CountdownPill } from "@/components/invite/GuestTools";
import { MapFrame } from "@/components/invite/MapFrame";
import {
  Cloud,
  Cross,
  CrossDivider,
  LaurelCrest,
  SectionTitle,
  Star,
  StarDivider,
  Tappable,
} from "@/components/invite/Decor";
import { invitation as inv, mapsDirUrl, mapsPinUrl, mapsUrl, wazeUrl } from "@/lib/invitation";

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
      <main className="relative overflow-hidden">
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

/** Double-layered arch with champagne-gold foil trim */
function PhotoArch() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="arch absolute -inset-5 bg-cream/50 blur-2xl" />
      <div className="arch relative bg-gold-gradient p-[3px] shadow-glow">
        <div className="arch bg-cream p-2.5">
          <div className="arch bg-gold-gradient p-px">
            <div className="arch relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-sky-soft">
              <img src={kenjiPhoto.url} alt={`Baby ${inv.firstName}`} className="absolute inset-0 h-full w-full object-cover object-[50%_35%]" />
              <div className="arch pointer-events-none absolute inset-3 border border-gold/50" />
            </div>
          </div>
        </div>
      </div>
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
          <Cross className="mx-auto mb-4 h-10 w-7" />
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
      <div className="reveal relative mx-auto mt-16 max-w-xl rounded-3xl border border-cream/80 bg-cream/80 px-6 py-10 text-center shadow-glow backdrop-blur-md sm:px-10">
        <img
          src={teddy}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={678}
          height={800}
          className="absolute -left-4 -top-14 w-20 sm:-left-10 sm:w-24"
        />
        <h2 className="text-4xl font-medium leading-tight text-primary sm:text-5xl">A little message from me</h2>
        <CrossDivider className="mt-3" />
        <p className="mt-5 leading-relaxed text-foreground">
          Hi, my dear family and friends! I'm {inv.fullName}, and I'm inviting you to share a very special day as I
          receive the blessing of baptism.
        </p>
        <p className="mt-3 leading-relaxed text-foreground">
          Please join Mommy, Daddy and me for a celebration filled with faith, love and happy memories.
        </p>
      </div>
    </section>
  );
}

/* ---------- WHAT ---------- */
function What() {
  return (
    <section id="what" className="relative bg-sky-soft px-5 py-16">
      <Cloud className="-right-14 top-6 w-40 sm:w-56" />
      <Star className="absolute left-8 top-10 h-5 w-5 animate-twinkle" />
      <div className="reveal relative mx-auto max-w-3xl">
        <SectionTitle eyebrow="What" title="My Christening" subtitle="A day of faith, love and family." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <InfoCard icon={<Church className="h-7 w-7" />} title="Baptism Ceremony">
            I'll receive the sacrament of baptism, surrounded by the people I love most.
          </InfoCard>
          <InfoCard icon={<PartyPopper className="h-7 w-7" />} title="Reception to follow">
            After the ceremony, let's celebrate together with food, laughter and happy memories.
          </InfoCard>
        </div>
      </div>
    </section>
  );
}

function IconBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gold-gradient p-[2px] shadow-soft">
      <div className="flex h-full w-full items-center justify-center rounded-full bg-secondary text-primary">
        {children}
      </div>
    </div>
  );
}

function InfoCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-cream/80 bg-cream/80 p-6 text-center shadow-soft backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
      <IconBadge>{icon}</IconBadge>
      <h3 className="mt-4 text-2xl font-semibold text-primary">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-foreground">{children}</p>
    </div>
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
        <div className="mt-8">
          <Countdown />
        </div>
        <div className="mt-6 rounded-[2rem] bg-gold-gradient p-[2px] shadow-glow">
          <div className="rounded-[calc(2rem-2px)] bg-cream p-2">
            <div className="rounded-[1.6rem] border border-dashed border-gold-deep/40 px-6 py-8 text-center">
              <CalendarHeart className="mx-auto h-9 w-9 text-gold-deep" aria-hidden="true" />
              <p className="mt-3 text-2xl font-bold tracking-wide text-primary sm:text-3xl">{inv.date}</p>
              <div className="mx-auto my-6 h-px w-24 bg-linear-to-r from-transparent via-gold-deep to-transparent" />
              <div className="grid gap-6 sm:grid-cols-2">
                <TimeRow label="Ceremony" value={inv.ceremonyTime} />
                <TimeRow label="Reception" value={inv.reception.time} />
              </div>
              <div className="mt-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                  Add to your calendar
                </p>
                <AddToCalendar />
              </div>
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
    <section id="where" className="relative bg-sky-soft px-5 py-16">
      <Cloud className="-right-10 top-10 w-36 sm:w-52" />
      <Star className="absolute left-5 top-6 h-5 w-5 animate-twinkle" />
      <div className="reveal relative mx-auto max-w-xl">
        <SectionTitle eyebrow="Where" title="Celebrate with me" />
        <div className="mt-10 rounded-[2rem] border border-cream/80 bg-cream/85 p-6 shadow-glow backdrop-blur-md sm:p-8">
          <VenueBlock
            icon={<Church className="h-7 w-7" />}
            label="Ceremony"
            name={inv.church.name}
            address={inv.church.address}
            time={inv.ceremonyTime}
            map={{ lat: inv.church.lat, lng: inv.church.lng }}
          />
          <div className="my-10 flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-linear-to-r from-transparent to-gold-deep" />
            <span className="font-display text-xl italic text-primary">Reception to follow</span>
            <span className="h-px flex-1 bg-linear-to-l from-transparent to-gold-deep" />
          </div>
          <VenueBlock
            icon={<PartyPopper className="h-7 w-7" />}
            label="Reception"
            name={inv.reception.name}
            address={inv.reception.address}
            time={inv.reception.time}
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
  map,
}: {
  icon: React.ReactNode;
  label: string;
  name: string;
  address: string;
  time: string;
  map?: { lat: number; lng: number };
}) {
  const small =
    "inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-primary/25 bg-cream px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-secondary";
  return (
    <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:text-left">
      <div className="sm:mx-0">
        <IconBadge>{icon}</IconBadge>
      </div>
      <div className="w-full flex-1">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">{label}</p>
        <p className="mt-1 text-lg font-bold text-primary">{name}</p>
        <p className="mt-1 flex items-start justify-center gap-1.5 text-sm text-foreground sm:justify-start">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
          {address}
        </p>
        <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-foreground sm:justify-start">
          <Clock className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
          {time}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <a
            href={map ? mapsPinUrl(map.lat, map.lng) : mapsUrl(name, address)}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Google Maps
          </a>
          {map && (
            <a
              href={mapsDirUrl(map.lat, map.lng)}
              target="_blank"
              rel="noopener noreferrer"
              className={small}
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Get directions
            </a>
          )}
          <a href={wazeUrl(name, address)} target="_blank" rel="noopener noreferrer" className={small}>
            <Navigation className="h-4 w-4 rotate-45" aria-hidden="true" />
            Waze
          </a>
          <CopyButton text={`${name}, ${address}`} className={small} />
        </div>
        {map && <MapFrame lat={map.lat} lng={map.lng} name={name} showLinks={false} />}
      </div>
    </div>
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
        <div className="arch-soft relative mx-auto mt-12 max-w-xs bg-gold-gradient p-[3px] shadow-glow">
          <figure className="arch-soft relative bg-cream px-6 pb-8 pt-12 text-center">
            <div className="arch-soft pointer-events-none absolute inset-2.5 border border-dashed border-gold-deep/40" />
            <Star className="absolute -top-5 left-1/2 h-9 w-9 -translate-x-1/2 fill-gold-deep" />
            <blockquote className="relative font-display text-3xl italic leading-snug text-primary">
              “{inv.verse.text}”
            </blockquote>
            <figcaption className="relative mt-4 text-sm font-medium text-foreground">{inv.verse.ref}</figcaption>
            <Cross className="relative mx-auto mt-4 h-8 w-6" />
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ---------- GODPARENTS ---------- */
function Godparents() {
  return (
    <section id="godparents" className="relative bg-sky-soft px-5 py-16">
      <Cloud className="-right-12 top-4 w-40 sm:w-60" />
      <Star className="absolute left-6 top-14 h-5 w-5 animate-twinkle" />
      <div className="reveal relative mx-auto max-w-4xl">
        <SectionTitle eyebrow="With love" title="My Godparents" subtitle="Chosen with love to guide me in faith." />
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <NameList title="Ninongs" subtitle="Godfathers" names={inv.godfathers} />
          <NameList title="Ninangs" subtitle="Godmothers" names={inv.godmothers} />
        </div>
        <Tappable label="Tap the teddy for a sparkle" className="mx-auto mt-8 block w-28 sm:w-32">
          <img src={teddy} alt="" loading="lazy" width={678} height={800} className="w-full" />
        </Tappable>
      </div>
    </section>
  );
}

function NameList({ title, subtitle, names }: { title: string; subtitle: string; names: string[] }) {
  return (
    <div className="arch-soft bg-gold-gradient p-[2px] shadow-glow">
      <div className="arch-soft relative bg-cream px-6 pb-8 pt-8 text-center">
        <div className="arch-soft pointer-events-none absolute inset-2.5 border border-gold-deep/30" />
        <LaurelCrest className="relative" />
        <h3 className="relative mt-1 text-3xl font-semibold text-primary sm:text-4xl">{title}</h3>
        <p className="relative text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">{subtitle}</p>
        <ul className="relative mt-5">
          {names.map((n) => (
            <li key={n} className="relative py-3.5 font-display text-xl font-semibold text-primary">
              <span aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-gold-deep/60 to-transparent" />
              <span
                aria-hidden="true"
                className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-gold-deep"
              />
              {n}
            </li>
          ))}
        </ul>
      </div>
    </div>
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
              className="group arch-soft relative bg-gold-gradient p-[2px] shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow"
            >
              <div className="arch-soft relative flex h-full flex-col items-center bg-cream px-3 pb-5 pt-8 text-center">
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
      <p className="mt-2 font-display text-lg text-foreground">Together with Mommy & Daddy, {inv.parents}</p>
      <p className="mt-6 font-display text-3xl italic text-primary sm:text-4xl">I can't wait to celebrate with you!</p>
      <a href="#who" className={`relative mt-8 ${pillGhost}`}>
        <span aria-hidden="true">↑</span> Back to top
      </a>
    </footer>
  );
}
