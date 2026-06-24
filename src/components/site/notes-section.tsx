import * as React from "react";
import { Section, SectionLabel } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { ArrowUpRight } from "lucide-react";

const NOTES = [
  {
    year: "2025",
    title: "Why most landing pages feel heavy (and how to lighten yours)",
    source: "Field Note",
  },
  {
    year: "2025",
    title: "Character without weight: a small studio playbook",
    source: "Field Note",
  },
  {
    year: "2025",
    title: "From see to buy: designing the quiet middle",
    source: "Field Note",
  },
  {
    year: "2025",
    title: "ASCII, vector, and the case for lighter interfaces",
    source: "Field Note",
  },
];

export function NotesSection() {
  return (
    <Section id="notes" className="border-t border-border">
      <SectionLabel index="06">Field Notes</SectionLabel>

      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <Reveal as="div" className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-4xl md:text-5xl">
            Small observations on design, products, and keeping things light.
          </h2>
        </Reveal>
        <Reveal delay={0.1} as="p" className="max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
          We write to think clearly. No newsletters, no pop-ups — just notes
          when something is worth saying.
        </Reveal>
      </div>

      <ul className="mt-12 border-t border-border">
        {NOTES.map((n, i) => (
          <Reveal
            key={n.title}
            as="li"
            delay={i * 0.04}
            className="group relative border-b border-border"
          >
            <a
              href="#notes"
              className="grid grid-cols-12 items-baseline gap-4 py-5 transition-colors hover:bg-card/40 sm:gap-6 sm:py-6"
            >
              <span className="col-span-3 font-mono text-xs text-muted-foreground sm:col-span-2">
                {n.year}
              </span>
              <div className="col-span-9 sm:col-span-8">
                <h3 className="font-display text-base font-medium tracking-tight transition-colors group-hover:text-brand sm:text-lg">
                  {n.title}
                </h3>
              </div>
              <span className="col-span-12 hidden items-center justify-end gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:col-span-2 sm:flex">
                {n.source}
                <ArrowUpRight className="size-3.5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
              </span>
            </a>
          </Reveal>
        ))}
      </ul>

      <Reveal as="p" delay={0.1} className="mt-8 font-mono text-xs text-muted-foreground">
        {"> "}more notes land as we learn. no schedule, no spam.
      </Reveal>
    </Section>
  );
}
