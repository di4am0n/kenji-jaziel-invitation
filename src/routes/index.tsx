import { createFileRoute } from "@tanstack/react-router";
import { Church, MapPin, PartyPopper, CalendarHeart, Clock, Navigation } from "lucide-react";

import teddy from "@/assets/teddy.png";
import balloon from "@/assets/balloon.png";
import giftDiapers from "@/assets/gift-diapers.png";
import giftClothes from "@/assets/gift-clothes.png";
import giftBooks from "@/assets/gift-books.png";
import giftToys from "@/assets/gift-toys.png";
import { SectionNav } from "@/components/invite/SectionNav";
import { Cloud, Cross, CrossDivider, SectionTitle, Star, StarDivider } from "@/components/invite/Decor";
import { invitation as inv, mapsUrl } from "@/lib/invitation";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "You're invited to Kenji Jaziel's Christening" },
      {
        name: "description",
        content: "Come celebrate Kenji Jaziel's Christening — date, time, church, reception, godparents and gift guide.",
      },
      { property: "og:title", content: "You're invited to Kenji Jaziel's Christening" },
      {
        property: "og:description",
        content: "A little blessing. My special day. Tap to see the when, where and all the details.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const gifts = [
  { img: giftDiapers, label: "Diapers & baby wipes" },
  { img: giftClothes, label: "Baby clothes & soft blankets" },
  { img: giftBooks, label: "Board books" },
  { img: giftToys, label: "Age-appropriate baby toys" },
];

function Index() {
  return (
    <>
      <SectionNav />
      <main className="relative overflow-hidden pt-14">
        <Who />
        <What />
        <When />
        <Where />
        <Why />
        <Godparents />
        <Gifts />
        <Closing />
      </main>
    </>
  );
}

function PhotoArch({ className = "" }: { className?: string }) {
  return (
    <div className={`arch relative aspect-[3/4] overflow-hidden bg-cream shadow-frame ${className}`}>
      <div className="absolute inset-3 arch border border-accent/50" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Cross className="h-12 w-9 opacity-40" />
      </div>
    </div>
  );
}

/* ---------- WHO ---------- */
function Who() {
  return (
    <section id="who" className="relative px-5 pb-16 pt-10 sm:pt-16">
      <Cloud className="-left-10 top-4 w-40 opacity-90 sm:w-56" />
      <Cloud className="-right-12 top-24 w-44 opacity-90 sm:w-64" />
      <Star className="absolute left-6 top-32 h-5 w-5 animate-twinkle" />
      <Star className="absolute right-10 top-8 h-6 w-6 animate-twinkle [animation-delay:1s]" />
      <Star className="absolute right-6 top-[55%] h-5 w-5 animate-twinkle [animation-delay:2s]" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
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
          <div className="mt-5 flex items-center justify-center gap-2 text-accent" aria-hidden="true">
            <span className="text-2xl">∽</span>
            <Star className="h-6 w-6" />
            <span className="text-2xl">∽</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm">
          <Cross className="mx-auto mb-4 h-10 w-7" />
          <PhotoArch />
          <img
            src={balloon}
            alt=""
            aria-hidden="true"
            width={303}
            height={800}
            className="pointer-events-none absolute -right-6 -top-6 w-14 animate-float sm:-right-14 sm:w-20"
          />
          <img
            src={teddy}
            alt="Teddy bear with a blue bow"
            width={678}
            height={800}
            className="absolute -bottom-6 -right-8 w-36 drop-shadow-lg sm:-right-20 sm:w-48"
          />
          <Cloud className="-bottom-10 -left-12 w-44 sm:w-52" />
        </div>
      </div>

      <p className="relative mt-16 text-center text-xl text-primary sm:text-2xl">
        Come celebrate my Christening with me!
      </p>

      <a
        href="#what"
        className="relative mx-auto mt-6 flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
      >
        See the details
        <span aria-hidden="true">↓</span>
      </a>

      {/* Little message */}
      <div className="relative mx-auto mt-16 max-w-xl rounded-3xl bg-cream/90 px-6 py-10 text-center shadow-soft sm:px-10">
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
      <div className="relative mx-auto max-w-3xl">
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

function InfoCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-border bg-cream p-6 text-center shadow-soft">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-primary">
        {icon}
      </div>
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
      <div className="relative mx-auto max-w-xl">
        <SectionTitle eyebrow="When" title="Save the date" />
        <div className="mt-10 rounded-[2rem] border-2 border-dashed border-accent/60 bg-cream p-2 shadow-soft">
          <div className="rounded-[1.6rem] border border-border px-6 py-8 text-center">
            <CalendarHeart className="mx-auto h-9 w-9 text-accent" aria-hidden="true" />
            <p className="mt-3 text-2xl font-bold tracking-wide text-primary sm:text-3xl">{inv.date}</p>
            <div className="mx-auto my-6 h-px w-24 bg-accent" />
            <div className="grid gap-6 sm:grid-cols-2">
              <TimeRow label="Ceremony" value={inv.ceremonyTime} />
              <TimeRow label="Reception" value={inv.reception.time} />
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
      <Star className="absolute left-6 top-24 h-5 w-5 animate-twinkle" />
      <div className="relative mx-auto max-w-xl">
        <SectionTitle eyebrow="Where" title="Celebrate with me" />
        <div className="mt-10 rounded-[2rem] bg-cream p-6 shadow-soft sm:p-8">
          <VenueBlock
            icon={<Church className="h-7 w-7" />}
            label="Ceremony"
            name={inv.church.name}
            address={inv.church.address}
            time={inv.ceremonyTime}
          />
          <div className="my-7 flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-accent" />
            <span className="font-display text-xl italic text-primary">Reception to follow</span>
            <span className="h-px flex-1 bg-accent" />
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
}: {
  icon: React.ReactNode;
  label: string;
  name: string;
  address: string;
  time: string;
}) {
  return (
    <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:text-left">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">{label}</p>
        <p className="mt-1 text-lg font-bold text-primary">{name}</p>
        <p className="mt-1 flex items-start justify-center gap-1.5 text-sm text-foreground sm:justify-start">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          {address}
        </p>
        <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-foreground sm:justify-start">
          <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          {time}
        </p>
        <a
          href={mapsUrl(name, address)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          Get directions
        </a>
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
      <div className="relative mx-auto max-w-xl">
        <SectionTitle
          eyebrow="Why"
          title="A gift from above"
          subtitle="We're giving thanks for this little blessing and welcoming him into the faith — and we'd love you there."
        />
        <figure className="arch-soft relative mx-auto mt-10 max-w-xs border-[10px] border-secondary bg-cream px-6 pb-8 pt-12 text-center shadow-soft">
          <Star className="absolute -top-4 left-1/2 h-8 w-8 -translate-x-1/2" />
          <blockquote className="font-display text-3xl italic leading-snug text-primary">
            “{inv.verse.text}”
          </blockquote>
          <figcaption className="mt-4 text-sm font-medium text-foreground">{inv.verse.ref}</figcaption>
          <Cross className="mx-auto mt-4 h-8 w-6" />
        </figure>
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
      <div className="relative mx-auto max-w-4xl">
        <SectionTitle eyebrow="With love" title="My Godparents" subtitle="Chosen with love to guide me in faith." />
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <NameList title="Ninongs · Godfathers" names={inv.godfathers} />
          <NameList title="Ninangs · Godmothers" names={inv.godmothers} />
        </div>
        <img
          src={teddy}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={678}
          height={800}
          className="mx-auto mt-8 w-28 sm:w-32"
        />
      </div>
    </section>
  );
}

function NameList({ title, names }: { title: string; names: string[] }) {
  return (
    <div className="arch-soft relative border-[10px] border-secondary bg-cream px-6 pb-8 pt-12 text-center shadow-soft">
      <Star className="absolute -top-5 left-1/2 h-9 w-9 -translate-x-1/2" />
      <h3 className="text-2xl text-primary sm:text-3xl">{title}</h3>
      <ul className="mt-4">
        {names.map((n) => (
          <li key={n} className="relative border-t border-accent/50 py-3.5 text-base font-bold text-primary">
            <span
              aria-hidden="true"
              className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-accent"
            />
            {n}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- GIFTS ---------- */
function Gifts() {
  return (
    <section id="gifts" className="relative px-5 py-16">
      <img
        src={balloon}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={303}
        height={800}
        className="pointer-events-none absolute right-4 top-6 w-12 animate-float sm:right-[10%] sm:w-16"
      />
      <Cloud className="-left-12 top-16 w-36 sm:w-52" />
      <div className="relative mx-auto max-w-5xl">
        <SectionTitle eyebrow="Gifts" title="A little gift guide" />
        <p className="mx-auto mt-4 max-w-lg text-center text-base leading-relaxed text-foreground sm:text-lg">
          Your presence and prayers are the sweetest gifts! If you would like to bring a little something for me, here
          are a few ideas:
        </p>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-6">
          {gifts.map((g) => (
            <li
              key={g.label}
              className="arch-soft relative flex flex-col items-center border-4 border-secondary bg-cream px-3 pb-5 pt-8 text-center shadow-soft"
            >
              <Star className="absolute -top-4 left-1/2 h-7 w-7 -translate-x-1/2" />
              <img
                src={g.img}
                alt={g.label}
                loading="lazy"
                width={800}
                height={600}
                className="aspect-square w-full object-contain"
              />
              <span className="mt-2 text-sm font-medium leading-snug text-primary sm:text-base">{g.label}</span>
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
    <footer className="relative bg-sky-soft px-5 pb-20 pt-10 text-center">
      <Cloud className="-right-10 bottom-4 w-40 sm:w-56" />
      <Cross className="mx-auto h-9 w-7" />
      <p className="mt-4 font-display text-2xl text-primary">With little hugs, {inv.fullName}</p>
      <p className="mt-2 font-display text-lg text-foreground">Together with Mommy & Daddy, {inv.parents}</p>
      <p className="mt-6 font-display text-3xl italic text-primary sm:text-4xl">I can't wait to celebrate with you!</p>
      <a
        href="#who"
        className="relative mt-8 inline-flex items-center gap-2 rounded-full border border-primary/30 px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-secondary"
      >
        <span aria-hidden="true">↑</span> Back to top
      </a>
    </footer>
  );
}
