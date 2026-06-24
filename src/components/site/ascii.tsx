import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Small ASCII motifs rendered in <pre>. Lightweight, vector-free, on-brand.
 */
export function Ascii({
  children,
  className,
  label,
}: {
  children: React.ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <div className={cn("font-mono", className)}>
      {label && (
        <span className="mb-1 block text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          {label}
        </span>
      )}
      <pre
        aria-hidden
        className="m-0 whitespace-pre leading-[1.1] text-foreground/85"
      >
        {children}
      </pre>
    </div>
  );
}

/** A compact "spark" used as a section glyph. */
export function Spark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-block select-none font-mono leading-none text-brand", className)}
    >
      ✳
    </span>
  );
}
