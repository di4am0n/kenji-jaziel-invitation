import { useSyncExternalStore } from "react";
import { Music } from "lucide-react";
import { lullaby } from "@/lib/lullaby";
import { cn } from "@/lib/utils";

export function useLullaby() {
  return useSyncExternalStore(lullaby.subscribe, lullaby.isPlaying, () => false);
}

export function MusicToggle() {
  const playing = useLullaby();
  return (
    <button
      type="button"
      onClick={lullaby.toggle}
      aria-pressed={playing}
      aria-label={playing ? "Pause the lullaby" : "Play a soft lullaby"}
      className={cn(
        "fixed bottom-4 right-4 z-50 flex h-12 items-center gap-2 rounded-full border border-cream/80 bg-cream/70 px-4 text-sm font-medium text-primary shadow-glow backdrop-blur-xl transition-transform hover:-translate-y-0.5",
        "pb-[env(safe-area-inset-bottom)]",
      )}
    >
      {playing ? (
        <span className="flex h-4 items-end gap-0.5" aria-hidden="true">
          {[0, 0.2, 0.4, 0.1].map((d, i) => (
            <span key={i} className="h-4 w-1 rounded-full bg-primary animate-eq" style={{ animationDelay: `${d}s` }} />
          ))}
        </span>
      ) : (
        <Music className="h-4 w-4" aria-hidden="true" />
      )}
      <span>{playing ? "Pause" : "Lullaby"}</span>
    </button>
  );
}
