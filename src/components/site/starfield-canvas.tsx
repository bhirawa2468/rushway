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

type Comet = {
  x: number;
  y: number;
  speed: number;
  len: number;
  alpha: number;
  decay: number;
  head: number;
};

type Nebula = {
  x: number;
  y: number;
  r: number;
  drift: number;
  phase: number;
};

const CFG = {
  starCount: 130,
  starRadiusMin: 0.2,
  starRadiusMax: 1.4,
  starAlphaMin: 0.1,
  starAlphaMax: 0.75,
  starTwinkleMin: 0.002,
  starTwinkleMax: 0.006,
  purpleStarRatio: 0.12,
  cometAngle: Math.PI / 5.5,
  cometSpeedMin: 4,
  cometSpeedMax: 7,
  cometLenMin: 120,
  cometLenMax: 240,
  cometDecayMin: 0.0025,
  cometDecayMax: 0.005,
  cometSpawnMin: 1100,
  cometSpawnMax: 2400,
  cometMaxActive: 3,
  cometHeadMin: 1.6,
  cometHeadMax: 3,
  purpleR: 167,
  purpleG: 139,
  purpleB: 250,
};

const cosA = Math.cos(CFG.cometAngle);
const sinA = Math.sin(CFG.cometAngle);

const PURPLE_RGB = `${CFG.purpleR},${CFG.purpleG},${CFG.purpleB}`;
const WHITE_RGB = "255,255,255";

/**
 * Lightweight cosmic canvas: starfield + comets + nebulae.
 * Performance optimizations for global/low-latency connections:
 * - Defers init to requestIdleCallback so LCP (headline) paints first
 * - Throttles render to ~30fps (halves main-thread work)
 * - Pauses entirely when hero is off-screen (IntersectionObserver)
 * - Reduced star/nebula count + capped DPR at 1.5
 * - Batches star draws by color (fewer state changes)
 */
export function StarfieldCanvas({ className }: { className?: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const reduceMotion = React.useRef(false);

  React.useEffect(() => {
    reduceMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Defer canvas setup until the browser is idle — don't block LCP.
    const idle =
      (window as unknown as { requestIdleCallback?: (cb: () => void) => void })
        .requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 120));

    const cancelIdle =
      (window as unknown as { cancelIdleCallback?: (h: number) => void })
        .cancelIdleCallback ?? ((h: unknown) => clearTimeout(h as number));

    const idleHandle = idle(() => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      startCanvas(ctx);
    });

    let cleanup: (() => void) | null = null;

    function startCanvas(ctx: CanvasRenderingContext2D) {
      let stars: Star[] = [];
      let comets: Comet[] = [];
      let nebulae: Nebula[] = [];
      let rafId = 0;
      let cometTimer: ReturnType<typeof setTimeout> | null = null;
      let running = true;
      let inView = true;
      let W = 0;
      let H = 0;
      let frame = 0; // throttle: render every 2nd frame (~30fps)

      function resize() {
        const parent = canvas!.parentElement;
        W = parent ? parent.clientWidth : canvas!.clientWidth;
        H = parent ? parent.clientHeight : canvas!.clientHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas!.width = W * dpr;
        canvas!.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function initStars() {
        stars = [];
        for (let i = 0; i < CFG.starCount; i++) {
          stars.push({
            x: Math.random() * W,
            y: Math.random() * H,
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
        const layout = [
          { x: 0.2, y: 0.14, r: 0.44 },
          { x: 0.8, y: 0.28, r: 0.38 },
          { x: 0.5, y: 0.82, r: 0.5 },
        ];
        for (const l of layout) {
          nebulae.push({
            x: l.x * W,
            y: l.y * H,
            r: l.r * Math.min(W, H),
            drift: 0.0006 + Math.random() * 0.0008,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      function spawnComet() {
        if (comets.length >= CFG.cometMaxActive) return;
        comets.push({
          x: Math.random() * W * 1.1 - W * 0.1,
          y: -40,
          speed:
            CFG.cometSpeedMin +
            Math.random() * (CFG.cometSpeedMax - CFG.cometSpeedMin),
          len:
            CFG.cometLenMin + Math.random() * (CFG.cometLenMax - CFG.cometLenMin),
          alpha: 1,
          decay:
            CFG.cometDecayMin +
            Math.random() * (CFG.cometDecayMax - CFG.cometDecayMin),
          head:
            CFG.cometHeadMin +
            Math.random() * (CFG.cometHeadMax - CFG.cometHeadMin),
        });
      }

      function scheduleComet() {
        if (!running) return;
        cometTimer = setTimeout(
          () => {
            spawnComet();
            scheduleComet();
          },
          CFG.cometSpawnMin +
            Math.random() * (CFG.cometSpawnMax - CFG.cometSpawnMin),
        );
      }

      let t = 0;
      function draw() {
        if (!ctx || !canvas) return;
        // Throttle: only render every 2nd frame (~30fps instead of 60fps)
        frame++;
        const shouldRender = frame % 2 === 0;

        if (inView && shouldRender) {
          ctx.clearRect(0, 0, W, H);
          t += 2; // advance time by 2 to compensate for skipped frames

          // ── Nebulae ──
          for (const n of nebulae) {
            const px = n.x + Math.cos(n.phase + t * n.drift) * 30;
            const py = n.y + Math.sin(n.phase + t * n.drift * 1.3) * 22;
            const breath = 0.85 + 0.15 * Math.sin(n.phase + t * n.drift * 2.1);
            const grad = ctx.createRadialGradient(px, py, 0, px, py, n.r);
            grad.addColorStop(0, `rgba(${PURPLE_RGB},${0.14 * breath})`);
            grad.addColorStop(0.45, `rgba(120,90,220,${0.06 * breath})`);
            grad.addColorStop(1, `rgba(${PURPLE_RGB},0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(px, py, n.r, 0, Math.PI * 2);
            ctx.fill();
          }

          // ── Stars (batched by color — white first, purple second) ──
          // Update twinkles, sort into two groups, draw each with one fillStyle set.
          ctx.fillStyle = `rgba(${WHITE_RGB},1)`;
          let purpleCount = 0;
          for (const s of stars) {
            s.a += s.as * s.ad;
            if (s.a >= CFG.starAlphaMax || s.a <= CFG.starAlphaMin) s.ad *= -1;
          }
          // White stars
          ctx.beginPath();
          for (const s of stars) {
            if (s.purple) continue;
            ctx.moveTo(s.x + s.r, s.y);
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          }
          ctx.fillStyle = `rgba(${WHITE_RGB},1)`;
          ctx.fill();
          // Purple stars
          ctx.beginPath();
          for (const s of stars) {
            if (!s.purple) continue;
            ctx.moveTo(s.x + s.r, s.y);
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            purpleCount++;
          }
          if (purpleCount > 0) {
            ctx.fillStyle = `rgba(${PURPLE_RGB},1)`;
            ctx.fill();
          }

          // ── Comets (skip if reduced motion) ──
          if (!reduceMotion.current) {
            comets = comets.filter((c) => {
              c.x += cosA * c.speed;
              c.y += sinA * c.speed;
              c.alpha -= c.decay;

              const tx = c.x - cosA * c.len;
              const ty = c.y - sinA * c.len;

              const grad = ctx.createLinearGradient(c.x, c.y, tx, ty);
              grad.addColorStop(0, `rgba(${PURPLE_RGB},${c.alpha})`);
              grad.addColorStop(0.35, `rgba(${PURPLE_RGB},${c.alpha * 0.5})`);
              grad.addColorStop(1, `rgba(${PURPLE_RGB},0)`);

              ctx.beginPath();
              ctx.moveTo(c.x, c.y);
              ctx.lineTo(tx, ty);
              ctx.strokeStyle = grad;
              ctx.lineWidth = c.head;
              ctx.lineCap = "round";
              ctx.stroke();

              // Bright white core head
              ctx.beginPath();
              ctx.arc(c.x, c.y, c.head, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(${WHITE_RGB},${c.alpha})`;
              ctx.fill();

              // Soft purple glow
              ctx.beginPath();
              ctx.arc(c.x, c.y, c.head * 4, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(${PURPLE_RGB},${c.alpha * 0.18})`;
              ctx.fill();

              return c.alpha > 0 && c.y < H + 60 && c.x < W + 250;
            });
          }
        }

        rafId = requestAnimationFrame(draw);
      }

      resize();
      initStars();
      initNebulae();
      if (!reduceMotion.current) scheduleComet();
      draw();

      const ro = new ResizeObserver(() => {
        resize();
        initStars();
        initNebulae();
      });
      if (canvas.parentElement) ro.observe(canvas.parentElement);

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inView = entry.isIntersecting;
          });
        },
        { threshold: 0 },
      );
      if (canvas.parentElement) io.observe(canvas.parentElement);

      cleanup = () => {
        running = false;
        cancelAnimationFrame(rafId);
        if (cometTimer) clearTimeout(cometTimer);
        ro.disconnect();
        io.disconnect();
      };
    }

    return () => {
      cancelIdle(idleHandle as number);
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -10,
        pointerEvents: "none",
      }}
    />
  );
}
