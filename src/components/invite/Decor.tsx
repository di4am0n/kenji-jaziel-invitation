import cloud from "@/assets/cloud.png";
import { cn } from "@/lib/utils";

export function Star({ className, style }: { className?: string; style?: React.CSSProperties }) {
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

/** Thin line – cross – thin line divider */
export function CrossDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span className="h-px w-16 bg-accent sm:w-24" />
      <Cross className="h-7 w-5" />
      <span className="h-px w-16 bg-accent sm:w-24" />
    </div>
  );
}

export function StarDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span className="h-px w-20 bg-accent sm:w-28" />
      <Star className="h-6 w-6" />
      <span className="h-px w-20 bg-accent sm:w-28" />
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
