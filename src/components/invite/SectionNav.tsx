import { useEffect, useRef, useState } from "react";
import { sections } from "@/lib/invitation";
import { cn } from "@/lib/utils";

export function SectionNav() {
  const [active, setActive] = useState<string>("who");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          const top = visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
          if (top) setActive(top.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Keep the active pill centred in the scrollable bar on phones (without moving the page)
  useEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (list && el) {
      list.scrollTo({ left: el.offsetLeft - list.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
    }
  }, [active]);

  return (
    <nav
      aria-label="Invitation sections"
      className="fixed inset-x-2 top-2 z-50 mx-auto max-w-3xl rounded-full border border-cream/80 bg-cream/55 shadow-soft backdrop-blur-xl backdrop-saturate-150"
    >
      <div
        ref={listRef}
        className="no-scrollbar relative flex items-center gap-1 overflow-x-auto rounded-full p-1.5 sm:justify-center"
      >
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            data-id={s.id}
            aria-current={active === s.id ? "true" : undefined}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
              active === s.id
                ? "bg-primary text-primary-foreground shadow-soft ring-1 ring-gold/70"
                : "text-primary hover:bg-cream/80",
            )}
          >
            {s.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
