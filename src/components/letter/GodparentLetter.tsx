import { Link } from "@tanstack/react-router";
import { Download, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import teddy from "@/assets/teddy.png";
import kenjiPhoto from "@/assets/kenji-portrait.jpg.asset.json";
import { Cloud, Cross, LaurelCrest, Star, StarDivider } from "@/components/invite/Decor";
import { invitation as inv } from "@/lib/invitation";
import { deliverFile } from "@/lib/download";

async function renderLetterPng(node: HTMLElement) {
  const { toBlob } = await import("html-to-image");
  await document.fonts?.ready;
  await Promise.all(
    Array.from(node.querySelectorAll("img")).map((img) => img.decode().catch(() => undefined)),
  );
  const blob = await toBlob(node, { pixelRatio: 3, cacheBust: true, style: { boxShadow: "none", margin: "0" } });
  if (!blob) throw new Error("Could not create image");
  return blob;
}

export type LetterKind = "tito" | "tita";

export function GodparentLetter({ kind }: { kind: LetterKind }) {
  const isTito = kind === "tito";
  const title = isTito ? "Tito" : "Tita";
  const role = isTito ? "Ninong" : "Ninang";
  const roleEn = isTito ? "Godfather" : "Godmother";
  const filename = `Letter-from-${inv.firstName}-to-${role}.png`;

  const captureRef = useRef<HTMLElement>(null);
  const [png, setPng] = useState<Blob | null>(null);
  const [status, setStatus] = useState<"preparing" | "ready" | "error">("preparing");

  // Prepare the image ahead of time so the tap saves it instantly (keeps phones happy).
  useEffect(() => {
    let cancelled = false;
    setStatus("preparing");
    setPng(null);
    const node = captureRef.current;
    if (!node) return;
    renderLetterPng(node)
      .then((blob) => {
        if (cancelled) return;
        setPng(blob);
        setStatus("ready");
      })
      .catch(() => !cancelled && setStatus("error"));
    return () => {
      cancelled = true;
    };
  }, [kind]);

  const onDownload = async () => {
    if (png) return void deliverFile(png, filename);
    if (!captureRef.current) return;
    setStatus("preparing");
    try {
      const blob = await renderLetterPng(captureRef.current);
      setPng(blob);
      setStatus("ready");
      await deliverFile(blob, filename);
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-sky px-4 py-10 sm:py-16">
      <Cloud className="pointer-events-none absolute -left-10 top-10 w-40 opacity-80" />
      <Cloud className="pointer-events-none absolute -right-12 top-1/2 w-48 opacity-70" />
      <Star className="absolute left-8 top-1/3 h-4 w-4 text-gold" />
      <Star className="absolute right-10 top-24 h-3 w-3 text-gold" />

      <nav className="relative mx-auto mb-6 flex max-w-xl justify-center gap-2" aria-label="Choose letter">
        {(["tito", "tita"] as const).map((k) => (
          <Link
            key={k}
            to={k === "tito" ? "/letter/tito" : "/letter/tita"}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
              k === kind ? "bg-primary text-primary-foreground shadow" : "bg-cream/80 text-foreground hover:bg-cream"
            }`}
          >
            {k === "tito" ? "For Ninong" : "For Ninang"}
          </Link>
        ))}
      </nav>

      <div className="relative mx-auto max-w-xl">
      <div className="p-3 sm:p-5">
      <article ref={captureRef} className="relative rounded-[2rem] border border-gold/40 bg-cream px-6 py-10 text-foreground shadow-xl sm:px-12 sm:py-14">
        <div className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-gold/30" />
        <div className="relative flex flex-col items-center text-center">
          <Cross className="mb-2 h-6 w-6 text-gold-deep" />
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">A little letter for my future {role}</p>
          <div className="relative my-5">
            <div className="rounded-full bg-gold-gradient p-[3px] shadow-glow">
              <div className="rounded-full bg-cream p-1.5">
                <img src={kenjiPhoto.url} alt={`Baby ${inv.firstName}`} crossOrigin="anonymous" className="h-36 w-36 rounded-full object-cover object-[50%_35%] sm:h-44 sm:w-44" />
              </div>
            </div>
            <img src={teddy} alt="" className="absolute -bottom-2 -right-8 w-16 sm:w-20" />
          </div>
          <LaurelCrest className="w-40 text-gold-deep" />
        </div>

        <div className="relative mt-6 space-y-4 text-left text-[15px] leading-relaxed sm:text-base">
          <p className="font-display text-3xl italic sm:text-4xl">Dear {title},</p>
          <p>
            Hi {title}! It's me, little {inv.firstName}. I may still be too small to say this out loud, so Mommy and
            Daddy are helping me write this letter to you. 💙
          </p>
          <p>
            Soon I will be christened and welcomed into God's family, and I would love for you to be part of that
            special day — not just as a guest, but as my <strong>{role}</strong> ({roleEn}).
          </p>
          <p>
            Mommy and Daddy chose you because you are kind, loving, and someone they truly trust. I would be so happy to
            have you guide me in faith, cheer me on as I grow, and be someone I can always run to.
          </p>
          <p>
            I promise to give you lots of giggles, sticky hugs, and maybe a few sleepless nights when you babysit me. 😊
          </p>
          <p className="font-medium">So, {title}… will you be my {role}?</p>
        </div>

        <StarDivider className="relative my-8" />

        <div className="relative text-center">
          <p className="text-sm text-muted-foreground">With lots of love and tiny hugs,</p>
          <p className="mt-1 font-display text-3xl italic">{inv.fullName}</p>
          <p className="mt-2 text-sm text-muted-foreground">with Mommy &amp; Daddy, {inv.parents}</p>
        </div>
      </article>
      </div>
      </div>

      <div className="relative mx-auto mt-6 flex max-w-xl flex-col items-center gap-2">
        <button
          type="button"
          onClick={onDownload}
          disabled={status === "preparing"}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg transition hover:opacity-90 disabled:opacity-60"
        >
          {status === "preparing" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
          {status === "preparing" ? "Preparing image…" : "Save letter as image (PNG)"}
        </button>
        {status === "error" && (
          <p className="text-xs text-destructive">Sorry, the image couldn't be made. Please try again.</p>
        )}
      </div>
    </main>
  );
}
