import * as React from "react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { ArrowUpRight } from "lucide-react";

const WORK = [
  {
    n: "01",
    name: "SaaS Dashboard",
    desc: "Dense data, calm hierarchy. Built to be lived in, not admired.",
    type: "Web App",
  },
  {
    n: "02",
    name: "Mobile App UI",
    desc: "Thumb-first, character-led. Motion that sticks without showing off.",
    type: "iOS / Android",
  },
  {
    n: "03",
    name: "Interactive Story",
    desc: "Scroll-driven narrative. World-building carried gently, never forced.",
    type: "Web",
  },
  {
    n: "04",
    name: "Landing Page System",
    desc: "Fast, modular, on-brand. Build once, use for seasons.",
    type: "Web",
  },
  {
    n: "05",
    name: "Design System",
    desc: "Small, durable components. The quiet backbone of every screen.",
    type: "System",
  },
  {
    n: "06",
    name: "Brand-led Webapp",
    desc: "Where utility meets a point of view. Functional, but never anonymous.",
    type: "Web App",
  },
];

export function WorkSection() {
  return (
    <Section id="work" className="relative border-t border-border">
      {/* Starless clearing — solid navy hides stars across the whole section,
          fading at the bottom to blend back into the starfield at Studio. */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to bottom, var(--background) 0%, var(--background) 88%, color-mix(in oklch, var(--background) 0%, transparent) 100%)",
        }}
      />
      {/* Soft nebula glow on top of the clearing */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-nebula opacity-90" />

      <SectionLabel index="01">Selected Work</SectionLabel>

      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <Reveal as="div" className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-4xl md:text-5xl">
            A few formats we keep returning to.
          </h2>
        </Reveal>
        <Reveal delay={0.1} as="p" className="max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
          Each one scoped together with you — never packaged, never templated.
        </Reveal>
      </div>

      {/* Text list — clean, like a catalogue */}
      <ul className="mt-12 border-t border-border">
        {WORK.map((w, i) => (
          <Reveal
            key={w.n}
            as="li"
            delay={i * 0.04}
            className="group relative border-b border-border"
          >
            <a
              href="#contact"
              className="grid grid-cols-12 items-baseline gap-4 py-6 transition-colors hover:bg-card/40 sm:gap-6 sm:py-8"
            >
              <span className="col-span-2 font-mono text-xs text-brand sm:col-span-1">
                {w.n}
              </span>
              <div className="col-span-10 sm:col-span-7">
                <h3 className="font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-brand sm:text-2xl md:text-3xl">
                  {w.name}
                </h3>
                <p className="mt-1.5 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {w.desc}
                </p>
                <span className="mt-2 inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:hidden">
                  {w.type}
                </span>
              </div>
              <span className="col-span-12 hidden font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:col-span-3 sm:block sm:text-right">
                {w.type}
              </span>
              <span className="col-span-12 flex items-center justify-end sm:col-span-1 sm:justify-end">
                <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
              </span>
            </a>
          </Reveal>
        ))}
      </ul>

      <Reveal as="p" delay={0.1} className="mt-8 font-mono text-xs text-muted-foreground">
        {"> "}a small studio — we take on a few projects at a time, on purpose.
      </Reveal>
    </Section>
  );
}
