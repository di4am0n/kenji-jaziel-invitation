import { useState, type CSSProperties, type ReactNode, type MouseEvent } from "react";
import cloud from "@/assets/cloud.png";
import { cn } from "@/lib/utils";

export function Star({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={style}
      className={cn("pointer-events-none fill-star drop-shadow-sm", className)}
    >
      <path d="M12 2.5l2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L12 16.4l-5.6 3.2 1.4-6.3L3 9l6.4-.6z" strokeLinejoin="round" />
    </svg>
  );
}

export function Cross({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 32" aria-hidden="true" className={cn("fill-star", className)}>
      <path d="M10 0h4v9h8v4h-8v19h-4V13H2V9h8z" />
    </svg>
  );
}

export function Cloud({ className }: { className?: string }) {
  return (
    <img
      src={cloud}
      alt=""
      aria-hidden="true"
      loading="lazy"
      width={800}
      height={448}
      className={cn("pointer-events-none absolute select-none animate-drift", className)}
    />
  );
}

/** Thin gold line – cross – thin gold line divider */
export function CrossDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span className="h-px w-16 bg-linear-to-r from-transparent to-gold-deep sm:w-24" />
      <Cross className="h-7 w-5" />
      <span className="h-px w-16 bg-linear-to-l from-transparent to-gold-deep sm:w-24" />
    </div>
  );
}

export function StarDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span className="h-px w-20 bg-linear-to-r from-transparent to-gold-deep sm:w-28" />
      <Star className="h-6 w-6" />
      <span className="h-px w-20 bg-linear-to-l from-transparent to-gold-deep sm:w-28" />
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">{eyebrow}</p>
      <h2 className="mt-2 text-5xl font-medium leading-[0.95] text-primary sm:text-6xl">{title}</h2>
      <CrossDivider className="mt-4" />
      {subtitle && <p className="mx-auto mt-3 max-w-md text-base text-foreground/90">{subtitle}</p>}
    </div>
  );
}

/* ---------- Laurel branch (computed along a curve) ---------- */
type Pt = [number, number];
const P: [Pt, Pt, Pt, Pt] = [[52, 96], [14, 84], [4, 44], [24, 6]];
const bez = (t: number): Pt => {
  const u = 1 - t;
  return ([0, 1] as const).map((k) => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]) as Pt;
};
const bezD = (t: number): Pt => {
  const u = 1 - t;
  return ([0, 1] as const).map(
    (k) => 3 * u * u * (P[1][k] - P[0][k]) + 6 * u * t * (P[2][k] - P[1][k]) + 3 * t * t * (P[3][k] - P[2][k]),
  ) as Pt;
};
const LEAVES = Array.from({ length: 10 }, (_, i) => {
  const t = 0.1 + i * 0.09;
  const [x, y] = bez(t);
  const [dx, dy] = bezD(t);
  const len = Math.hypot(dx, dy);
  const side = i % 2 ? 1 : -1;
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const cx = x + (-dy / len) * side * 5;
  const cy = y + (dx / len) * side * 5;
  return { cx: cx.toFixed(2), cy: cy.toFixed(2), rot: (ang - side * 35).toFixed(1) };
});

export function LaurelBranch({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 60 100"
      aria-hidden="true"
      className={cn("fill-gold-deep stroke-gold-deep", flip && "-scale-x-100", className)}
    >
      <path d="M52 96 C14 84 4 44 24 6" fill="none" strokeWidth="1.4" strokeLinecap="round" />
      {LEAVES.map((l, i) => (
        <ellipse key={i} cx={l.cx} cy={l.cy} rx="7" ry="2.6" stroke="none" transform={`rotate(${l.rot} ${l.cx} ${l.cy})`} />
      ))}
    </svg>
  );
}

export function LaurelCrest({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-end justify-center", className)} aria-hidden="true">
      <LaurelBranch className="h-16 w-10" />
      <Cross className="mb-4 h-9 w-7 fill-primary" />
      <LaurelBranch className="h-16 w-10" flip />
    </div>
  );
}

/* ---------- Tap-for-sparkles wrapper ---------- */
const BURST = Array.from({ length: 9 }, (_, i) => {
  const a = (i / 9) * Math.PI * 2;
  const d = 46 + (i % 3) * 16;
  return { dx: `${(Math.cos(a) * d).toFixed(1)}px`, dy: `${(Math.sin(a) * d).toFixed(1)}px`, rot: `${i * 40}deg`, gold: i % 2 === 0 };
});

export function Tappable({ children, className, label }: { children: ReactNode; className?: string; label: string }) {
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [popKey, setPopKey] = useState(0);

  const onTap = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const fromPointer = e.clientX !== 0 || e.clientY !== 0;
    const x = fromPointer ? e.clientX - r.left : r.width / 2;
    const y = fromPointer ? e.clientY - r.top : r.height / 2;
    const id = Date.now() + Math.random();
    setBursts((b) => [...b, { id, x, y }]);
    setPopKey((k) => k + 1);
    window.setTimeout(() => setBursts((b) => b.filter((p) => p.id !== id)), 900);
  };

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onTap}
      className={cn("relative cursor-pointer touch-manipulation select-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
    >
      <span key={popKey} className={cn("block", popKey > 0 && "animate-pop")}>
        {children}
      </span>
      {bursts.map((b) => (
        <span key={b.id} className="pointer-events-none absolute z-10" style={{ left: b.x, top: b.y }}>
          {BURST.map((s, i) => (
            <Star
              key={i}
              className={cn("absolute left-0 top-0 h-3.5 w-3.5 animate-burst", s.gold && "fill-gold-deep")}
              style={{ "--dx": s.dx, "--dy": s.dy, "--rot": s.rot } as CSSProperties}
            />
          ))}
        </span>
      ))}
    </button>
  );
}
