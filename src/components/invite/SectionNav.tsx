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

  // Keep the active pill visible in the scrollable bar on phones
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  return (
    <nav
      aria-label="Invitation sections"
      className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-cream/80 backdrop-blur-md"
    >
      <div
        ref={listRef}
        className="no-scrollbar mx-auto flex max-w-4xl items-center gap-1.5 overflow-x-auto px-3 py-2.5 sm:justify-center sm:gap-2"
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
                ? "bg-primary text-primary-foreground shadow-soft"
                : "text-primary hover:bg-secondary",
            )}
          >
            {s.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
