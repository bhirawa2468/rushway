import * as React from "react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";

const ROLES = [
  { role: "Product & UI Design", note: "in-house" },
  { role: "Front-end", note: "in-house" },
  { role: "Backend", note: "with trusted partners" },
];

export function StudioSection() {
  return (
    <Section id="studio" className="border-t border-border">
      <SectionLabel index="02">Studio</SectionLabel>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Left: year + roles */}
        <div className="lg:col-span-4">
          <Reveal as="div">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              active since
            </p>
            <p className="mt-2 font-display text-5xl font-bold tracking-tight sm:text-6xl">
              2025
              <span className="text-brand">—</span>
            </p>
          </Reveal>

          <Reveal delay={0.1} as="div" className="mt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              what we run
            </p>
            <ul className="mt-4 space-y-3">
              {ROLES.map((r) => (
                <li
                  key={r.role}
                  className="flex items-baseline justify-between gap-4 border-b border-border pb-3"
                >
                  <span className="font-display text-base font-medium sm:text-lg">
                    {r.role}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {r.note}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Right: narrative */}
        <div className="lg:col-span-8">
          <Reveal as="div">
            <p className="text-pretty font-display text-2xl font-medium leading-[1.25] tracking-tight text-balance sm:text-3xl">
              RUSHWAY began with a quiet frustration — most interfaces today are{" "}
              <span className="text-brand">heavy</span>, over-decorated, and slow
              to load, yet still somehow forgettable.
            </p>
          </Reveal>

          <Reveal delay={0.08} as="p" className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            We kept meeting founders who wanted something expressive but
            shippable. And we kept noticing the same gap: designers who were
            great at visuals but not at flow, and UX-ers who understood flow but
            fell flat on visuals. Rarely both in the same room.
          </Reveal>

          <Reveal delay={0.16} as="p" className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            So we built a small studio around that gap — product and UI design
            for lightweight, character-driven digital products. No Behance-only
            artistry. No agency overhead. No “good enough” design handed off by
            a developer.
          </Reveal>

          <Reveal delay={0.24} as="div" className="mt-8 rounded-xl border-l-2 border-brand bg-card/40 py-4 pl-5 pr-4">
            <p className="text-pretty font-display text-lg font-medium leading-snug sm:text-xl">
              What we hold: a strong visual world, lightweight technology, and a
              clear path from first glance to first purchase.
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
