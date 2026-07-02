"use client";

import * as React from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  a: number;
  as: number;
  ad: number;
  purple: boolean;
};

type Nebula = {
  x: number;
  y: number;
  r: number;
  drift: number;
  phase: number;
};

const CFG = {
  starCount: 220,
  starRadiusMin: 0.2,
  starRadiusMax: 1.4,
  starAlphaMin: 0.1,
  starAlphaMax: 0.75,
  starTwinkleMin: 0.002,
  starTwinkleMax: 0.006,
  purpleStarRatio: 0.12,
  // RUSHWAY celestial purple #A78BFA
  purpleR: 167,
  purpleG: 139,
  purpleB: 250,
};

/**
 * Cosmic canvas backdrop: twinkling starfield + drifting nebulae.
 * Renders fixed behind everything (z-index handled by parent stacking).
 */
export function StarfieldCanvas({ className }: { className?: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let stars: Star[] = [];
    let nebulae: Nebula[] = [];
    let rafId = 0;
    let running = true;

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initStars() {
      stars = [];
      const w = window.innerWidth;
      const h = window.innerHeight;
      for (let i = 0; i < CFG.starCount; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r:
            CFG.starRadiusMin +
            Math.random() * (CFG.starRadiusMax - CFG.starRadiusMin),
          a:
            CFG.starAlphaMin +
            Math.random() * (CFG.starAlphaMax - CFG.starAlphaMin),
          as:
            CFG.starTwinkleMin +
            Math.random() * (CFG.starTwinkleMax - CFG.starTwinkleMin),
          ad: 1,
          purple: Math.random() < CFG.purpleStarRatio,
        });
      }
    }

    function initNebulae() {
      nebulae = [];
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Four soft nebula clouds — artistic placement.
      const layout = [
        { x: 0.18, y: 0.12, r: 0.42 },
        { x: 0.82, y: 0.22, r: 0.36 },
        { x: 0.5, y: 0.85, r: 0.5 },
        { x: 0.12, y: 0.7, r: 0.3 },
      ];
      for (const l of layout) {
        nebulae.push({
          x: l.x * w,
          y: l.y * h,
          r: l.r * Math.min(w, h),
          drift: 0.0006 + Math.random() * 0.0008,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    let t = 0;
    function draw() {
      if (!ctx || !canvas) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      t += 1;

      // ── Artistic nebulae (drifting soft radial clouds) ──
      for (const n of nebulae) {
        const px = n.x + Math.cos(n.phase + t * n.drift) * 30;
        const py = n.y + Math.sin(n.phase + t * n.drift * 1.3) * 22;
        const breath = 0.85 + 0.15 * Math.sin(n.phase + t * n.drift * 2.1);
        const grad = ctx.createRadialGradient(px, py, 0, px, py, n.r);
        grad.addColorStop(0, `rgba(${CFG.purpleR},${CFG.purpleG},${CFG.purpleB},${0.14 * breath})`);
        grad.addColorStop(0.45, `rgba(120,90,220,${0.06 * breath})`);
        grad.addColorStop(1, `rgba(${CFG.purpleR},${CFG.purpleG},${CFG.purpleB},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // ── Stars (twinkle) ──
      for (const s of stars) {
        s.a += s.as * s.ad;
        if (s.a >= CFG.starAlphaMax || s.a <= CFG.starAlphaMin) s.ad *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.purple
          ? `rgba(${CFG.purpleR},${CFG.purpleG},${CFG.purpleB},${s.a})`
          : `rgba(255,255,255,${s.a})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    function handleResize() {
      resize();
      initStars();
      initNebulae();
    }

    resize();
    initStars();
    initNebulae();
    draw();

    window.addEventListener("resize", handleResize);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
