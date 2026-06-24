import * as React from "react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";

const GROUPS = [
  {
    label: "Product Design",
    items: [
      "concept",
      "structure",
      "user flow",
      "design system",
      "assets",
      "prototype",
      "narrative",
    ],
  },
  {
    label: "Front-end",
    items: [
      "UI implementation",
      "landing pages",
      "simple webapp",
      "micro-interactions",
    ],
  },
  {
    label: "With partners",
    items: ["database", "API", "auth", "basic MVP logic"],
  },
  {
    label: "Always on",
    items: [
      "wireframe",
      "user flow",
      "click prototype",
      "technical communication",
    ],
  },
];

export function ExpertiseSection() {
  return (
    <Section id="expertise" className="border-t border-border">
      <SectionLabel index="04">Expertise</SectionLabel>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal as="div" className="lg:col-span-7">
          <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-4xl md:text-5xl">
            The full spectrum, one designer&apos;s head — and honesty about
            what&apos;s partnered out.
          </h2>
        </Reveal>
        <Reveal delay={0.1} as="p" className="text-pretty text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:pt-2 sm:text-lg">
          We hold product design and front-end in-house. Backend, we run
          alongside people we trust — so the handoff never breaks the flow.
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
        {GROUPS.map((g, i) => (
          <Reveal
            key={g.label}
            delay={i * 0.06}
            as="div"
            className="bg-background p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {g.label}
              </p>
              <span className="font-mono text-[10px] text-brand">
                0{i + 1}
              </span>
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {g.items.map((it) => (
                <span
                  key={it}
                  className="rounded-full border border-border bg-card/40 px-3 py-1.5 font-mono text-xs text-foreground/80"
                >
                  {it}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
