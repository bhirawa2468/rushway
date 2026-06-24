import * as React from "react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";

const PILLARS = [
  {
    index: "01",
    title: "Mood & Narrative",
    body: "Every product has a world. We find it before we draw a single screen — tone, character, the feeling it should leave behind.",
    art: `✳`,
  },
  {
    index: "02",
    title: "Lightweight Tech",
    body: "Vector, type, and small motion. Expressive without the weight — performant by default, not as an afterthought.",
    art: `▸_`,
  },
  {
    index: "03",
    title: "Clear Flow",
    body: "From see → understand → try → buy. Every layer earns its place; nothing exists just to fill a screen.",
    art: `○ → ●`,
  },
];

const STEPS = [
  {
    n: "01",
    title: "Listen",
    body: "We start with your story, goals, and constraints. No design begins until the context is clear.",
  },
  {
    n: "02",
    title: "Frame",
    body: "User flow, structure, and scope — including what we choose not to build.",
  },
  {
    n: "03",
    title: "Design",
    body: "The visual world, design system, assets, and a prototype you can actually feel.",
  },
  {
    n: "04",
    title: "Build",
    body: "Front-end that’s light, tidy, and finished with micro-interactions that stick.",
  },
  {
    n: "05",
    title: "Ship",
    body: "Clean handoff and technical notes, so your team keeps moving without confusion.",
  },
];

export function ApproachSection() {
  return (
    <Section id="approach" className="border-t border-border">
      <SectionLabel index="03">Approach</SectionLabel>

      <Reveal as="div" className="mt-8 max-w-3xl">
        <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-4xl md:text-5xl">
          Three quiet principles, five honest steps.
        </h2>
      </Reveal>

      {/* Principles */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <Reveal
            key={p.index}
            delay={i * 0.08}
            as="div"
            className="group relative flex flex-col rounded-xl border border-border bg-card/40 p-6 transition-colors hover:border-brand/40 hover:bg-card sm:p-7"
          >
            <div className="flex items-center justify-between">
              <span
                aria-hidden
                className="font-mono text-3xl font-medium leading-none text-brand sm:text-4xl"
              >
                {p.art}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                [{p.index}]
              </span>
            </div>
            <h3 className="mt-8 font-display text-xl font-semibold tracking-tight sm:text-2xl">
              {p.title}
            </h3>
            <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
              {p.body}
            </p>
          </Reveal>
        ))}
      </div>

      {/* Steps */}
      <Reveal as="div" delay={0.1} className="mt-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          how a project moves
        </p>
      </Reveal>

      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {STEPS.map((s, i) => (
          <Reveal
            key={s.n}
            delay={i * 0.05}
            as="div"
            className="group relative bg-background p-6 transition-colors hover:bg-card sm:p-7"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-display text-4xl font-bold text-border transition-colors group-hover:text-brand/30">
                {s.n}
              </span>
              <span className="font-mono text-brand opacity-0 transition-opacity group-hover:opacity-100">
                ✳
              </span>
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold tracking-tight sm:text-xl">
              {s.title}
            </h3>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
              {s.body}
            </p>
          </Reveal>
        ))}
      </div>

      <Reveal as="p" delay={0.1} className="mt-8 flex items-center gap-3 font-mono text-xs text-muted-foreground">
        <span className="h-px w-8 bg-brand" />
        Rushed work compounds into regret. We move at the pace the work asks for.
      </Reveal>
    </Section>
  );
}
