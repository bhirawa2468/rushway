"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Menu, ArrowUpRight, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { RushwayMark } from "@/components/site/rushway-mark";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";

const NAV = [
  { label: "Work", href: "#work", index: "01" },
  { label: "Studio", href: "#studio", index: "02" },
  { label: "Approach", href: "#approach", index: "03" },
  { label: "Notes", href: "#notes", index: "06" },
  { label: "Contact", href: "#contact", index: "07" },
];

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    // Canonical next-themes mount guard — avoids hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);
  const isDark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="grid size-9 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-brand hover:text-brand"
    >
      {mounted ? (
        isDark ? <Sun className="size-4" /> : <Moon className="size-4" />
      ) : (
        <span className="size-4" />
      )}
    </button>
  );
}

export function SiteHeader() {
  const scrolled = useScrolled(16);
  const [open, setOpen] = React.useState(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Wordmark */}
        <Link
          href="#top"
          className="group flex items-center gap-2"
          aria-label="RUSHWAY home"
        >
          <RushwayMark size={22} className="transition-transform duration-500 group-hover:rotate-[18deg]" />
          <span className="font-display text-xl font-bold tracking-tight">
            RUSHWAY
          </span>
          <span className="font-mono text-[10px] font-medium text-brand">®</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="font-mono text-[10px] text-brand/70">
                {item.index}
              </span>
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="#contact"
            className="group hidden items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-brand hover:text-brand-foreground sm:inline-flex"
          >
            Say hello
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="grid size-9 place-items-center rounded-full border border-border text-foreground md:hidden"
              >
                <Menu className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full border-l border-border bg-background p-6 sm:max-w-sm"
            >
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-bold">RUSHWAY®</span>
                  <SheetClose asChild>
                    <button
                      aria-label="Close menu"
                      className="font-mono text-xs text-muted-foreground"
                    >
                      [ esc ]
                    </button>
                  </SheetClose>
                </div>
                <nav className="mt-10 flex flex-col gap-1">
                  {NAV.map((item) => (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className="group flex items-baseline gap-3 border-b border-border py-4"
                      >
                        <span className="font-mono text-xs text-brand">
                          {item.index}
                        </span>
                        <span className="font-display text-3xl font-medium">
                          {item.label}
                        </span>
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-auto">
                  <SheetClose asChild>
                    <Link
                      href="#contact"
                      className="flex items-center justify-between rounded-full bg-foreground px-5 py-3.5 text-background"
                    >
                      <span className="font-medium">Say hello</span>
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </SheetClose>
                  <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
                    Strong visual.
                    <br />
                    Light code. Clear flow.
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
