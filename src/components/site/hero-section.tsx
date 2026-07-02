import * as React from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Marquee } from "@/components/site/marquee";
import { RushwayMark } from "@/components/site/rushway-mark";
import { StarfieldCanvas } from "@/components/site/starfield-canvas";
import { Reveal } from "@/components/site/reveal";

const STATUS_ITEMS = [
  "RUSHWAY®",
  "EST. 2025",
  "PRODUCT & UI DESIGN STUDIO",
  "JAVA · ID",
  "STATUS: ACCEPTING WORK",
];

const TICKER = [
  "Product Design",
  "UI Design",
  "Front-end",
  "Micro-interactions",
  "Design Systems",
  "Click Prototypes",
  "Landing Pages",
  "Interactive Stories",
  "User Flow",
  "Narrative",
];

export function HeroSection() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-16">
      {/* Live cosmic backdrop — scoped to hero only (stars + comets + nebulae) */}
      <StarfieldCanvas />
      {/* Faded celestial coordinate grid (over the live starfield canvas) */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid bg-grid-fade opacity-50" />
      {/* Fine grain texture */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grain opacity-[0.03]" />

      {/* Status bar */}
      <div className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center gap-4 overflow-x-auto px-5 py-2.5 sm:px-8 scrollbar-thin">
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
            </span>
            live
          </span>
          <span className="hidden h-3 w-px bg-border sm:block" />
          {STATUS_ITEMS.map((s, i) => (
            <React.Fragment key={s}>
              <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {s}
              </span>
              {i < STATUS_ITEMS.length - 1 && (
                <span className="hidden text-brand/60 sm:inline">/</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-12 pt-24 sm:px-8 sm:pt-32 lg:pb-20 lg:pt-40">
        {/* Eyebrow */}
        <div
          className="hero-reveal-up flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
          style={{ animationDelay: "0s" }}
        >
          <span className="text-brand">[00]</span>
          <span className="h-px w-8 bg-border" />
          <span>Product &amp; UI Design Studio</span>
        </div>

        {/* Headline — staggered slide-up via CSS */}
        <h1 className="mt-7">
          <span className="block overflow-hidden pb-6 -mb-6">
            <span
              className="hero-headline-line block font-display text-[clamp(2.5rem,11vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.03em] sm:text-7xl md:text-8xl lg:text-[7.5rem]"
              style={{ animationDelay: "0.05s" }}
            >
              Lightweight
            </span>
          </span>
          <span className="block overflow-hidden pb-6 -mb-6">
            <span
              className="hero-headline-line block font-display text-[clamp(2.5rem,11vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.03em] sm:text-7xl md:text-8xl lg:text-[7.5rem]"
              style={{ animationDelay: "0.13s" }}
            >
              Product
            </span>
          </span>
          <span className="block overflow-hidden pb-6 -mb-6">
            <span
              className="hero-headline-line block font-display text-[clamp(2.5rem,11vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.03em] sm:text-7xl md:text-8xl lg:text-[7.5rem]"
              style={{ animationDelay: "0.21s" }}
            >
              <span className="font-serif-it font-normal text-brand">
                Interfaces
              </span>
              <span className="text-brand">.</span>
            </span>
          </span>
        </h1>

        {/* Tagline + stat row */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-border pt-8 lg:grid-cols-12">
          <p
            className="hero-reveal-up col-span-1 max-w-xl text-pretty text-lg leading-snug text-foreground sm:text-xl lg:col-span-7"
            style={{ animationDelay: "0.4s" }}
          >
            For SaaS, apps, and interactive stories — interfaces that carry
            character without carrying weight.
          </p>

          <div
            className="hero-reveal-up col-span-1 lg:col-span-5"
            style={{ animationDelay: "0.48s" }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              founded
            </p>
            <div className="mt-1 flex flex-row items-baseline gap-3 lg:flex-col lg:items-start lg:gap-0">
              <p className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
                2025
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground lg:mt-1">
                Java · ID
              </p>
            </div>
          </div>
        </div>

        {/* Supporting paragraph */}
        <p
          className="hero-reveal-up mt-10 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          style={{ animationDelay: "0.56s" }}
        >
          We design interfaces that are expressive where it matters and quiet
          where they should be — built light enough to load fast, clear enough
          to feel obvious, and shaped with enough character to be remembered.
        </p>

        {/* Soft CTA */}
        <div
          className="hero-reveal-up mt-10 flex flex-wrap items-center gap-3"
          style={{ animationDelay: "0.64s" }}
        >
          <Link
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-brand hover:text-brand"
          >
            See selected work
            <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
          </Link>
        </div>
      </div>

      {/* Ticker marquee */}
      <div className="border-y border-border bg-foreground py-3.5 text-background">
        <Marquee duration={28}>
          {TICKER.map((t, i) => (
            <div key={t} className="flex items-center">
              <span className="px-6 font-mono text-xs uppercase tracking-[0.2em]">
                {t}
              </span>
              <span className="text-brand">{i % 2 === 0 ? "✦" : "→"}</span>
            </div>
          ))}
        </Marquee>
      </div>

      {/* Principle strip — starless clearing */}
      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        {/* Clearing: fade out the stars in this zone */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 75% 100% at 50% 50%, var(--background) 40%, color-mix(in oklch, var(--background) 55%, transparent) 72%, transparent 100%)",
          }}
        />
        <Reveal as="div" className="flex flex-col items-center gap-4 text-center">
          <RushwayMark size={28} className="animate-twinkle" />
          <p className="font-display text-2xl font-medium leading-snug tracking-tight text-balance sm:text-3xl md:text-4xl">
            Strong visual. <span className="text-brand">Light code.</span> Clear
            flow.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
            Space to rush forward
          </p>
        </Reveal>
      </div>
    </section>
  );
}
