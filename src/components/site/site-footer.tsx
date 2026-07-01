import * as React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Marquee } from "@/components/site/marquee";
import { RushwayMark } from "@/components/site/rushway-mark";

const COLS = [
  {
    title: "studio",
    links: [
      { label: "Work", href: "#work" },
      { label: "Studio", href: "#studio" },
      { label: "Approach", href: "#approach" },
      { label: "Notes", href: "#notes" },
    ],
  },
  {
    title: "connect",
    links: [
      { label: "Say hello", href: "#contact" },
      { label: "hello@rushway.space", href: "mailto:hello@rushway.space" },
      { label: "Instagram", href: "#" },
      { label: "Dribbble", href: "#" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-background">
      {/* Tagline marquee */}
      <div className="border-b border-border py-4">
        <Marquee duration={32} reverse>
          {[
            "Strong visual",
            "Light code",
            "Clear flow",
            "Lightweight product interfaces",
            "Space to rush forward",
          ].map((t) => (
            <span
              key={t}
              className="flex items-center gap-3 px-6 font-display text-xl font-medium text-muted-foreground sm:text-2xl"
            >
              {t}
              <span className="text-brand">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Columns */}
        <div className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-4 sm:py-16">
          <div className="col-span-2 sm:col-span-2">
            <Link href="#top" className="flex items-center gap-2">
              <RushwayMark size={26} />
              <span className="font-display text-3xl font-bold tracking-tight">
                RUSHWAY
              </span>
              <span className="font-mono text-xs text-brand">®</span>
            </Link>
            <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              Product &amp; UI Design Studio for SaaS, apps, and interactive
              stories. Lightweight by default — space to rush forward.
            </p>
            <p className="mt-5 font-display text-sm font-medium">
              Strong visual. <span className="text-brand">Light code.</span>{" "}
              Clear flow.
            </p>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-foreground/80 transition-colors hover:text-brand"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Giant wordmark */}
        <div className="relative select-none border-t border-border pt-8">
          <h2 className="font-display text-[22vw] font-bold leading-[0.8] tracking-[-0.04em] text-foreground/90 sm:text-[18vw] lg:text-[15rem]">
            RUSHWAY<span className="text-brand">.</span>
          </h2>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-border py-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            <span>© {new Date().getFullYear()} RUSHWAY®</span>
            <span className="hidden text-brand/60 sm:inline">/</span>
            <span>est. 2025</span>
            <span className="hidden text-brand/60 sm:inline">/</span>
            <span>Java · ID</span>
            <span className="hidden text-brand/60 sm:inline">/</span>
            <span>built lightweight</span>
          </div>
          <Link
            href="#top"
            className="group inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-brand hover:text-brand"
          >
            back to top
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
