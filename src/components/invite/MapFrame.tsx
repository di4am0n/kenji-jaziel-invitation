import { useState } from "react";
import { Hand, Navigation } from "lucide-react";

import { mapsDirUrl, mapsEmbedUrl, mapsPinUrl } from "@/lib/invitation";

/**
 * Live Google map pinned to exact coordinates.
 *
 * The map is shown but "asleep" (pointer events off) so guests can still scroll
 * the page past it on a phone. Tapping it wakes the map up so they can pan and
 * zoom, and the links underneath always work.
 */
export function MapFrame({
  lat,
  lng,
  name,
  label = "Tap the map to move around",
  showLinks = true,
}: {
  lat: number;
  lng: number;
  name: string;
  label?: string;
  showLinks?: boolean;
}) {
  const [live, setLive] = useState(false);

  return (
    <div className="mt-5">
      <div className="relative overflow-hidden rounded-[1.5rem] border-2 border-gold-deep/45 shadow-glow">
        <iframe
          title={`Map showing the location of ${name}`}
          src={mapsEmbedUrl(lat, lng)}
          className="h-56 w-full border-0 sm:h-64"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          style={{ pointerEvents: live ? "auto" : "none" }}
          tabIndex={live ? 0 : -1}
          aria-hidden={!live}
        />
        {!live && (
          <button
            type="button"
            onClick={() => setLive(true)}
            className="absolute inset-0 flex items-end justify-center bg-sky-soft/25 pb-4 transition-colors hover:bg-sky-soft/10"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-deep/50 bg-cream/95 px-4 py-2 text-sm font-medium text-primary shadow-soft">
              <Hand className="h-4 w-4" aria-hidden="true" />
              {label}
            </span>
          </button>
        )}
      </div>
      {showLinks && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <a
            href={mapsDirUrl(lat, lng)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Get directions
          </a>
          <a
            href={mapsPinUrl(lat, lng)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-primary/25 bg-cream px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-secondary"
          >
            Open in Google Maps
          </a>
        </div>
      )}
    </div>
  );
}
