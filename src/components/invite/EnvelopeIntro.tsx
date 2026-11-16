import { useEffect, useState } from "react";
import { Music } from "lucide-react";
import { invitation as inv } from "@/lib/invitation";
import { lullaby } from "@/lib/lullaby";
import { cn } from "@/lib/utils";
import { Cloud, Cross, Star } from "./Decor";

const KEY = "invite-opened";
type Stage = "closed" | "opening" | "leaving" | "done";

export function EnvelopeIntro() {
  const [stage, setStage] = useState<Stage>("closed");

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) setStage("done");
  }, []);

  useEffect(() => {
    const el = document.documentElement;
    el.style.overflow = stage === "done" ? "" : "hidden";
    return () => {
      el.style.overflow = "";
    };
  }, [stage]);

  const open = (withMusic: boolean) => {
    if (stage !== "closed") return;
    if (withMusic) lullaby.play();
    sessionStorage.setItem(KEY, "1");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStage("opening");
    window.setTimeout(() => setStage("leaving"), reduce ? 50 : 1700);
    window.setTimeout(() => setStage("done"), reduce ? 400 : 2400);
  };

  if (stage === "done") return null;
  const opened = stage !== "closed";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your invitation envelope"
      className={cn(
        "fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden bg-sky-gradient px-6 text-center transition-opacity duration-700",
        stage === "leaving" && "pointer-events-none opacity-0",
      )}
    >
      <Cloud className="-left-12 top-10 w-48 opacity-90" />
      <Cloud className="-right-14 bottom-16 w-56 opacity-90" />
      <Star className="absolute left-[12%] top-[22%] h-5 w-5 animate-twinkle" />
      <Star className="absolute right-[14%] top-[14%] h-6 w-6 animate-twinkle [animation-delay:1s]" />
      <Star className="absolute bottom-[22%] left-[18%] h-4 w-4 animate-twinkle [animation-delay:2s]" />

      <p className="relative text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">
        A little invitation for you
      </p>
      <h1 className="relative mt-2 font-display text-4xl font-medium text-primary sm:text-5xl">From {inv.fullName}</h1>

      <button
        type="button"
        onClick={() => open(false)}
        aria-label="Open the invitation"
        className="relative mt-24 aspect-[3/2] w-[min(82vw,360px)] [perspective:1200px] outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {/* back */}
        <span className="absolute inset-0 rounded-2xl bg-secondary shadow-glow" />
        {/* letter */}
        <span
          className="absolute inset-x-[7%] bottom-[6%] top-[8%] z-10 flex flex-col items-center justify-center rounded-xl border border-gold/70 bg-cream shadow-soft transition-transform duration-700 ease-out"
          style={{ transform: opened ? "translateY(-58%)" : "none", transitionDelay: opened ? "0.45s" : "0s" }}
        >
          <Cross className="h-6 w-5" />
          <span className="mt-1 font-display text-2xl font-semibold uppercase tracking-wide text-primary">
            {inv.fullName}
          </span>
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Christening
          </span>
        </span>
        {/* front pocket */}
        <span
          className="absolute inset-0 z-20 rounded-2xl bg-sky-deep"
          style={{ clipPath: "polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)" }}
        />
        <span
          className="absolute inset-0 z-20 rounded-2xl border border-cream/70"
          style={{ clipPath: "polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)" }}
        />
        {/* flap */}
        <span
          className="absolute inset-x-0 top-0 h-[60%] origin-top"
          style={{
            transform: opened ? "rotateX(180deg)" : "none",
            zIndex: opened ? 5 : 30,
            transition: "transform 0.7s cubic-bezier(.4,0,.2,1), z-index 0s linear 0.35s",
          }}
        >
          <span className="absolute inset-0 rounded-t-2xl bg-accent" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
        </span>
        {/* wax seal */}
        <span
          className={cn(
            "absolute left-1/2 top-[60%] z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-gradient shadow-soft ring-4 ring-cream/60 transition-all duration-300",
            opened && "scale-50 opacity-0",
          )}
        >
          <Cross className="h-7 w-5 fill-primary" />
        </span>
      </button>

      <div className={cn("relative mt-10 flex flex-col items-center gap-3 transition-opacity", opened && "opacity-0")}>
        <button
          type="button"
          onClick={() => open(false)}
          className="min-h-12 rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow-soft ring-1 ring-gold/70 transition-transform hover:-translate-y-0.5"
        >
          Open invitation
        </button>
        <button
          type="button"
          onClick={() => open(true)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-primary hover:bg-cream/60"
        >
          <Music className="h-4 w-4" aria-hidden="true" />
          Open with a soft lullaby
        </button>
      </div>
    </div>
  );
}
