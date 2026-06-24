"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
};

/**
 * Pure-CSS marquee. Renders children twice and translates -50%.
 */
export function Marquee({
  children,
  className,
  duration = 30,
  reverse = false,
  pauseOnHover = true,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group relative flex w-full overflow-hidden",
        pauseOnHover && "marquee-pause",
        className,
      )}
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      <div
        className={cn(
          "flex shrink-0 items-center",
          reverse ? "animate-marquee-rev" : "animate-marquee",
        )}
      >
        {children}
      </div>
      <div
        aria-hidden
        className={cn(
          "flex shrink-0 items-center",
          reverse ? "animate-marquee-rev" : "animate-marquee",
        )}
      >
        {children}
      </div>
    </div>
  );
}
