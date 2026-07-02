import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * RUSHWAY logo mark — an open circle (orbit) with a 4-pointed star at top
 * and a small dot at bottom. Cosmic / spatial identity.
 */
export function RushwayMark({
  className,
  size = 24,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("text-brand", className)}
    >
      {/* open orbit ring (gap at top) */}
      <path
        d="M 16 3.5 A 12.5 12.5 0 1 0 16 28.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      {/* 4-pointed star at top */}
      <path
        d="M 16 1.2 L 17.05 5.4 L 21.2 6.4 L 17.05 7.4 L 16 11.6 L 14.95 7.4 L 10.8 6.4 L 14.95 5.4 Z"
        fill="currentColor"
      />
      {/* small dot at bottom */}
      <circle cx="16" cy="29.6" r="1.3" fill="currentColor" />
    </svg>
  );
}
