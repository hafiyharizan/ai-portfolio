"use client";

import { useEffect, useRef } from "react";

export function Atmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const spotlight = spotlightRef.current;
    if (!canvas || !spotlight) return;

    const ctx = canvas.getContext("2d")!;
    type Particle = { x: number; y: number; r: number; vx: number; vy: number; a: number };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let animId = 0;
    let lastW = 0;

    // Reading computed styles every frame forces a style recalc; cache the
    // particle colour and refresh it only when the theme attributes change.
    let particleRgb = "237,237,240";
    const readColor = () => {
      particleRgb =
        getComputedStyle(document.documentElement).getPropertyValue("--particle-rgb").trim() ||
        "237,237,240";
    };
    readColor();
    const themeObserver = new MutationObserver(readColor);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-appearance", "style"],
    });

    function resize() {
      // Mobile browsers fire resize when the URL bar shows/hides; only
      // reallocate the canvas when the size really changes.
      const dpr = Math.min(devicePixelRatio, 2);
      const w = innerWidth;
      const h = innerHeight;
      if (w === lastW && Math.abs(h * dpr - canvas!.height) < 120 * dpr) return;
      lastW = w;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = w + "px";
      canvas!.style.height = h + "px";
      ctx.scale(dpr, dpr);
      if (reducedMotion) draw();
    }

    const count = innerWidth < 768 ? 22 : 40;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 1.1 + 0.3,
      vx: (Math.random() - 0.5) * 0.1,
      vy: (Math.random() - 0.5) * 0.1 - 0.03,
      a: Math.random() * 0.5 + 0.15,
    }));

    function draw() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of particles) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(${particleRgb},${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function tick() {
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = innerWidth;
        if (p.x > innerWidth) p.x = 0;
        if (p.y < 0) p.y = innerHeight;
        if (p.y > innerHeight) p.y = 0;
      }
      draw();
      animId = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    if (reducedMotion) draw();
    else tick();

    let rAF = 0;
    let mx = 0;
    let my = 0;
    function onMove(e: PointerEvent) {
      mx = e.clientX;
      my = e.clientY;
      if (rAF) return;
      rAF = requestAnimationFrame(() => {
        spotlight!.style.setProperty("--mx", mx + "px");
        spotlight!.style.setProperty("--my", my + "px");
        rAF = 0;
      });
    }
    if (finePointer) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      cancelAnimationFrame(rAF);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      {/* Gradient blobs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="v2-blob h-[380px] w-[380px] md:h-[700px] md:w-[700px]"
          style={{
            top: "-20%", right: "-12%",
            background: "var(--accent)",
            opacity: "var(--blob-primary-opacity)",
          }}
        />
        <div
          className="v2-blob h-[300px] w-[300px] md:h-[520px] md:w-[520px]"
          style={{
            bottom: "-18%", left: "-10%",
            background: "var(--accent-hot)",
            opacity: "var(--blob-secondary-opacity)",
            animationDelay: "-10s",
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.5,
            backgroundImage:
              "linear-gradient(to right, rgba(var(--grid-line-rgb), var(--grid-line-alpha)) 1px, transparent 1px), linear-gradient(to bottom, rgba(var(--grid-line-rgb), var(--grid-line-alpha)) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse 80% 60% at 70% 50%, black 30%, transparent 85%)",
          }}
        />
      </div>

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[1] opacity-45"
        aria-hidden="true"
      />

      {/* Cursor spotlight */}
      <div
        ref={spotlightRef}
        className="pointer-events-none fixed inset-0 z-[1] hidden [@media(pointer:fine)]:block"
        style={{
          background:
            "radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), var(--accent-soft), transparent 55%)",
        }}
        aria-hidden="true"
      />
    </>
  );
}
