import * as React from "react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";

const CONVICTIONS = [
  {
    n: "01",
    title: "Character over decoration",
    body: "A product should feel like something, not just look like everything. We design for recognition, not trends.",
  },
  {
    n: "02",
    title: "Light over heavy",
    body: "If it can be done with type, vector, and small motion, it should be. Weight is a tax on the user — we don’t pass it on.",
  },
  {
    n: "03",
    title: "Flow over features",
    body: "A clear path beats a crowded screen. We design the journey first, then decide what earns a place on it.",
  },
  {
    n: "04",
    title: "Honesty over hype",
    body: "We say what’s in-house and what’s partnered, what’s feasible and what’s not. No mystery, no surprises mid-project.",
  },
];

export function ConvictionsSection() {
  return (
    <Section className="border-t border-border">
      <SectionLabel index="05">What We Hold</SectionLabel>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal as="div" className="lg:col-span-7">
          <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-4xl md:text-5xl">
            Four things we don&apos;t bend on.
          </h2>
        </Reveal>
        <Reveal delay={0.1} as="p" className="text-pretty text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:pt-2 sm:text-lg">
          Not awards — we&apos;re too new for those. Just the convictions that
          hold the studio together when a project gets complicated.
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {CONVICTIONS.map((c, i) => (
          <Reveal
            key={c.n}
            delay={i * 0.06}
            as="div"
            className="group relative overflow-hidden rounded-xl border border-border bg-card/40 p-6 transition-colors hover:border-brand/40 sm:p-8"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-display text-5xl font-bold tracking-tight text-border transition-colors group-hover:text-brand/30">
                {c.n}
              </span>
              <span className="font-mono text-brand opacity-0 transition-opacity group-hover:opacity-100">
                ✳
              </span>
            </div>
            <h3 className="mt-6 font-display text-xl font-semibold tracking-tight sm:text-2xl">
              {c.title}
            </h3>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              {c.body}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
