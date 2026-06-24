"use client";

import * as React from "react";
import { motion, type Variant } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "span" | "li" | "p" | "h2" | "h3";
  once?: boolean;
};

/**
 * Lightweight scroll reveal. Transform/opacity only — cheap to animate.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
  as = "div",
  once = true,
}: RevealProps) {
  const MotionTag = motion[as] as typeof motion.div;
  const hidden: Variant = { opacity: 0, y };
  const visible: Variant = {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <MotionTag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-60px" }}
      variants={{ hidden, visible }}
    >
      {children}
    </MotionTag>
  );
}
