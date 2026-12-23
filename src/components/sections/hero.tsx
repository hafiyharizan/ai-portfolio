"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "@/lib/constants";
import dynamic from "next/dynamic";

// The chat modal is only needed after a click: keep it out of the initial bundle.
const AskAIModal = dynamic(
  () => import("@/components/ask-ai-modal").then((m) => m.AskAIModal),
  { ssr: false },
);

const HEADLINE = ["Hi,", "I'm", "Hafiy"];
const STACK = [
  "Python","SQL","Pandas","FastAPI","Oracle","PostgreSQL",
  "MariaDB","Power BI","Docker","GitLab CI/CD","Linux","Azure AI",
  "PHP","TypeScript","React","Next.js","Node.js",
];

type ModuleKey = "js" | "php" | "opencode" | "react" | "postgres";
type Module = {
  key: ModuleKey;
  ico: string;
  icoVariant: "accent" | "blue" | "green";
  name: string;
  ver: string;
  /** Position classes: stacked layout by default, desktop overrides at ≥1101px. */
  pos: string;
  delay: string;
};

const MODULES: Module[] = [
  { key: "react",    ico: "R",  icoVariant: "accent", name: "react",      ver: "18.3",   delay: "-0.2s", pos: "top-[-4%] left-[-6%] min-[1101px]:top-[-6%] min-[1101px]:left-[-22%]" },
  { key: "js",       ico: "JS", icoVariant: "green",  name: "javascript", ver: "ES2025", delay: "-1.4s", pos: "top-[52%] right-[-8%] min-[1101px]:top-[18%] min-[1101px]:right-[-9%] min-[1400px]:right-[-26%]" },
  { key: "opencode", ico: "◈",  icoVariant: "blue",   name: "opencode",   ver: "latest", delay: "-2.8s", pos: "bottom-[22%] left-[-8%] min-[1101px]:bottom-[24%] min-[1101px]:left-[-26%]" },
  { key: "postgres", ico: "P",  icoVariant: "accent", name: "postgres",   ver: "16",     delay: "-4.0s", pos: "hidden min-[1101px]:flex top-[-8%] right-[-18%]" },
  { key: "php",      ico: "P",  icoVariant: "blue",   name: "php",        ver: "8.3",    delay: "-5.2s", pos: "hidden min-[1101px]:flex top-[42%] left-[-30%]" },
];

const icoStyle: Record<Module["icoVariant"], React.CSSProperties> = {
  accent: { background: "linear-gradient(135deg, var(--accent), var(--accent-hot))", color: "var(--accent-ink)" },
  blue:   { background: "oklch(0.5 0.14 265)", color: "#fff" },
  green:  { background: "linear-gradient(135deg, var(--accent-light), var(--accent-hot))", color: "#fff" },
};

function perthTime() {
  return new Date().toLocaleTimeString("en-AU", {
    timeZone: "Australia/Perth",
    hour: "2-digit", minute: "2-digit", hour12: false,
  });
}

export function Hero() {
  const [modalOpen, setModalOpen] = useState(false);
  // Mounted (closed) once the browser is idle or the button is approached, so
  // its CSS open transition still plays on first click.
  const [modalMounted, setModalMounted] = useState(false);
  const [clock, setClock]         = useState("--:--");
  const portraitRef = useRef<HTMLDivElement>(null);
  const rAFRef      = useRef(0);

  useEffect(() => {
    const updateClock = () => setClock(perthTime());
    const timeout = window.setTimeout(updateClock, 0);
    const id = window.setInterval(updateClock, 30_000);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(id);
    };
  }, []);

  useEffect(() => {
    const mount = () => setModalMounted(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(mount, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(mount, 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    // Tilt only makes sense with a mouse; skip it on touch devices.
    if (!window.matchMedia("(pointer: fine)").matches) return;
    function onMove(e: PointerEvent) {
      if (rAFRef.current) return;
      rAFRef.current = requestAnimationFrame(() => {
        const cx = innerWidth / 2, cy = innerHeight / 2;
        const dx = (e.clientX - cx) / cx;
        const dy = (e.clientY - cy) / cy;
        if (portraitRef.current) {
          portraitRef.current.style.transform = `rotateY(${dx * 3.5}deg) rotateX(${-dy * 3.5}deg)`;
        }
        rAFRef.current = 0;
      });
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(rAFRef.current);
    };
  }, []);

  return (
    <>
      <section
        className="relative z-[2] mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 pb-20 pt-6 min-[721px]:gap-12 min-[721px]:px-7 min-[721px]:pt-9 min-[1101px]:min-h-[calc(100svh-72px)] min-[1101px]:grid-cols-[1.25fr_1fr] min-[1101px]:gap-[72px] min-[1101px]:px-12 min-[1101px]:pb-20 min-[1101px]:pt-10"
        aria-label="Hero"
      >
        {/* ——— Left column ——— */}
        <div className="relative">
          {/* Eyebrow */}
          <div
            className="v2-up mb-6 inline-flex items-center gap-1.5 rounded-full min-[360px]:whitespace-nowrap border px-3 py-1.5 text-[10px] min-[721px]:gap-2.5 min-[721px]:text-[11px]"
            style={{
              fontFamily: "var(--font-jb-mono)",
              color: "var(--muted)",
              borderColor: "var(--line-strong)",
              background: "var(--bg-soft)",
              animationDelay: "0.1s",
            }}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: "var(--accent)", boxShadow: "0 0 10px var(--accent)" }}
            />
            <span>Senior Software Engineer</span>
            <span style={{ color: "var(--muted-foreground)" }}>/</span>
            <span>Full-stack</span>
            <span style={{ color: "var(--muted-foreground)" }}>/</span>
            <span>Data &amp; AI</span>
          </div>

          {/* Headline */}
          <h1
            className="text-balance"
            style={{
              fontSize: "clamp(32px, 5.6vw, 78px)",
              fontWeight: 600,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              color: "var(--foreground)",
            }}
          >
            {HEADLINE.map((word, i) => (
              <span
                key={i}
                className="v2-word mr-[0.22em]"
                style={{
                  animationDelay: `${0.15 + i * 0.06}s`,
                  ...(word === "AI-native" || word === "Hafiy"
                    ? {
                        background: "linear-gradient(110deg, var(--accent) 10%, var(--accent-hot) 50%, var(--accent) 90%)",
                        backgroundSize: "200% 100%",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        animation: `reveal-word 0.8s cubic-bezier(0.22,1,0.36,1) ${0.15 + i * 0.06}s forwards, sheen 6s linear ${0.15 + i * 0.06 + 0.8}s infinite`,
                      }
                    : {}),
                }}
              >
                {word}
              </span>
            ))}
            <span
              className="ml-1 inline-block"
              style={{
                width: 3,
                height: "0.85em",
                background: "var(--accent)",
                verticalAlign: "-0.08em",
                boxShadow: "0 0 12px var(--accent)",
                animation: "blink 1s steps(2) infinite",
              }}
            />
          </h1>

          {/* Sub copy */}
          <p
            className="v2-up mt-5 max-w-[540px] text-[15px] leading-[1.55] min-[721px]:text-[17px]"
            style={{ color: "var(--muted)", animationDelay: "0.75s" }}
          >
            I build across the{" "}
            <span style={{ color: "var(--foreground)", fontWeight: 500 }}>full stack</span>
            {" "}— from data pipelines and backend systems to the front-end users see.
            <br />
            <span className="mt-1 inline-block text-[13px] min-[721px]:text-[15px]" style={{ color: "var(--muted-foreground)" }}>
              4+ years shipping production-grade work, now using{" "}
              <span style={{ color: "var(--accent)" }}>AI</span>
              {" "}to move faster and cover more ground.
            </span>
          </p>

          {/* Metrics strip */}
          <div
            className="v2-up mt-7 grid max-w-[540px] grid-cols-3 border-y py-4"
            style={{ animationDelay: "0.88s", borderColor: "var(--line)" }}
          >
            {[
              { v: "3M+",   k: "Customers served" },
              { v: "100%",  k: "On-time compliance" },
              { v: "4+ yrs", k: "Shipping in production" },
            ].map((m, i) => (
              <div
                key={m.k}
                className={i > 0 ? "border-l px-3 min-[721px]:px-[18px]" : "pr-3 min-[721px]:pr-[18px]"}
                style={{ borderColor: "var(--line)" }}
              >
                <div
                  className="flex items-baseline gap-1 text-xl font-semibold min-[721px]:text-2xl"
                  style={{ letterSpacing: "-0.02em", color: "var(--accent)" }}
                >
                  {m.v}
                </div>
                <div
                  className="mt-1 uppercase"
                  style={{
                    fontFamily: "var(--font-jb-mono)",
                    fontSize: 10,
                    color: "var(--muted-foreground)",
                    letterSpacing: "0.08em",
                  }}
                >
                  {m.k}
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="v2-up mt-6 flex flex-wrap items-center gap-3" style={{ animationDelay: "1.0s" }}>
            <a
              href="#projects"
              className="group relative inline-flex h-[46px] items-center gap-2.5 rounded-[10px] px-5 text-sm font-medium transition-all duration-200 hover:-translate-y-px"
              style={{
                background: "var(--foreground)",
                color: "var(--background)",
                letterSpacing: "-0.005em",
                boxShadow: "var(--primary-action-shadow)",
              }}
            >
              View projects
              <span className="transition-transform duration-200 group-hover:translate-x-[3px]">→</span>
            </a>

            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-[46px] items-center gap-2 rounded-[10px] border px-5 text-sm font-medium transition-all duration-200 hover:-translate-y-px"
              style={{
                color: "var(--accent)",
                borderColor: "var(--accent-line)",
                background: "var(--accent-soft)",
                letterSpacing: "-0.005em",
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h4" />
              </svg>
              Resume
              <span className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>

            <button
              onClick={() => {
                setModalMounted(true);
                setModalOpen(true);
              }}
              onPointerEnter={() => setModalMounted(true)}
              onFocus={() => setModalMounted(true)}
              onTouchStart={() => setModalMounted(true)}
              className="relative inline-flex h-[46px] items-center gap-2.5 overflow-hidden rounded-[10px] border px-5 text-sm font-medium transition-all duration-200 hover:-translate-y-px"
              style={{
                color: "var(--foreground)",
                borderColor: "var(--line-strong)",
                background: "var(--bg-soft)",
                letterSpacing: "-0.005em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 0 1px var(--accent-line), 0 0 24px var(--accent-soft)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--line-strong)";
                (e.currentTarget as HTMLElement).style.boxShadow = "";
              }}
            >
              <span
                className="pointer-events-none absolute inset-0 -z-[1]"
                style={{
                  background: "linear-gradient(110deg, transparent 30%, var(--accent-soft) 50%, transparent 70%)",
                  animation: "shimmer-btn 3s ease-in-out infinite",
                }}
              />
              <span
                className="h-[7px] w-[7px] rounded-full"
                style={{ background: "var(--accent)", boxShadow: "0 0 8px var(--accent)", animation: "pulse-ok 1.8s ease-in-out infinite" }}
              />
              Ask my AI
            </button>

          </div>

          {/* Stack ticker — hidden on very small screens */}
          <div
              className="v2-up mt-8 hidden max-w-[600px] items-center gap-4 overflow-hidden min-[721px]:flex"
              style={{ animationDelay: "1.15s" }}
            >
              <span
                className="shrink-0 uppercase"
                style={{ fontFamily: "var(--font-jb-mono)", fontSize: 11, color: "var(--muted-foreground)", letterSpacing: "0.08em" }}
              >
                {"// stack"}
              </span>
              <div
                className="flex flex-1 items-center gap-2.5 overflow-hidden"
                style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}
              >
                <div
                  className="flex shrink-0 items-center gap-2.5"
                  style={{ animation: "slide 30s linear infinite", whiteSpace: "nowrap" }}
                >
                  {[...STACK, ...STACK].map((s, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5"
                      style={{
                        fontFamily: "var(--font-jb-mono)",
                        fontSize: 11,
                        borderColor: "var(--line-strong)",
                        background: "var(--bg-soft)",
                        color: "var(--muted)",
                      }}
                    >
                      <span className="h-1 w-1 rounded-full" style={{ background: "var(--accent)" }} />
                      {s}
                    </span>
                  ))}
                </div>
              </div>
          </div>
        </div>

        {/* ——— Right column: portrait ——— */}
        <div className="order-first flex items-center justify-center min-[1101px]:order-none">
          <div
            className="relative w-[min(280px,68vw)] min-[721px]:w-[min(340px,80vw)] min-[1101px]:w-[min(420px,100%)]"
            style={{ perspective: 1400 }}
          >
            <div
              ref={portraitRef}
              className="relative w-full"
              style={{
                aspectRatio: "4/5",
                transformStyle: "preserve-3d",
                transition: "transform 0.15s ease-out",
                animation: "reveal-pop 1s cubic-bezier(0.22,1,0.36,1) 0.4s both",
              }}
            >
              {/* Portrait card */}
              <div
                className="relative h-full w-full overflow-hidden rounded-2xl"
                style={{
                  border: "1px solid var(--line-strong)",
                  background: "var(--card)",
                  boxShadow: "var(--portrait-shadow)",
                }}
              >
                {/* Poster is the video's first frame, so there's no visual swap when it starts */}
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster="/hero-avatar-poster.webp"
                  aria-label="Animated portrait of Hafiy Harizan"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  style={{ filter: "saturate(1.05) contrast(1.04)" }}
                >
                  <source src="/hero-avatar.mp4" type="video/mp4" />
                </video>
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ background: "var(--portrait-overlay)" }}
                />

                {/* Top label bar */}
                <div
                  className="absolute left-3.5 right-3.5 top-3.5 z-[4] flex items-center justify-between"
                  style={{ fontFamily: "var(--font-jb-mono)", fontSize: 10 }}
                >
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2 py-1"
                    style={{ background: "var(--glass-bg)", backdropFilter: "blur(10px)", border: "1px solid var(--glass-border)" }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: "#e23", boxShadow: "0 0 8px #e23", animation: "pulse-ok 1.2s ease-in-out infinite" }}
                    />
                    LIVE
                  </span>
                  <span
                    className="rounded-full px-2 py-1"
                    style={{ background: "var(--glass-bg)", backdropFilter: "blur(10px)", border: "1px solid var(--glass-border)", color: "var(--muted)" }}
                  >
                    ID_0401
                  </span>
                </div>

                {/* Data bar */}
                <div
                  className="absolute bottom-3 left-3 right-3 z-[4] grid rounded-[10px] px-3 py-2.5"
                  style={{
                    gridTemplateColumns: "1fr auto 1fr",
                    fontFamily: "var(--font-jb-mono)",
                    fontSize: 10,
                    background: "var(--glass-bg-strong)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid var(--glass-border)",
                  }}
                >
                  <div className="flex flex-col gap-0.5">
                    <span style={{ color: "var(--muted-foreground)", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase" }}>Engineer</span>
                    <span style={{ color: "var(--foreground)" }}>Hafiy Harizan</span>
                  </div>
                  <div className="flex items-center px-3" style={{ color: "var(--muted-foreground)" }}>·</div>
                  <div className="flex flex-col items-end gap-0.5">
                    <span style={{ color: "var(--muted-foreground)", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase" }}>Local</span>
                    <span>
                      <span style={{ color: "var(--accent)" }}>{clock}</span>
                      {" · Perth"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Corner brackets */}
              {(["tl","tr","bl","br"] as const).map((corner) => (
                <span
                  key={corner}
                  className="pointer-events-none absolute z-[5]"
                  style={{
                    width: 18, height: 18,
                    ...(corner === "tl" && { top: -1, left: -1, borderTop: "2px solid var(--accent)", borderLeft: "2px solid var(--accent)", borderTopLeftRadius: 16 }),
                    ...(corner === "tr" && { top: -1, right: -1, borderTop: "2px solid var(--accent)", borderRight: "2px solid var(--accent)", borderTopRightRadius: 16 }),
                    ...(corner === "bl" && { bottom: -1, left: -1, borderBottom: "2px solid var(--accent)", borderLeft: "2px solid var(--accent)", borderBottomLeftRadius: 16 }),
                    ...(corner === "br" && { bottom: -1, right: -1, borderBottom: "2px solid var(--accent)", borderRight: "2px solid var(--accent)", borderBottomRightRadius: 16 }),
                  }}
                />
              ))}

              {/* Floating module badges */}
              {MODULES.map((m) => (
                  <div
                    key={m.key}
                    className={`absolute z-[6] flex items-center gap-2 rounded-[10px] px-2.5 py-2 min-[721px]:gap-2.5 min-[721px]:px-3.5 min-[721px]:py-2.5 ${m.pos}`}
                    style={{
                      fontFamily: "var(--font-jb-mono)",
                      fontSize: 11,
                      color: "var(--foreground)",
                      background: "var(--module-bg)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid var(--line-strong)",
                      boxShadow: "var(--module-shadow)",
                      animation: `float 7s ease-in-out ${m.delay} infinite`,
                      transform: "translateZ(50px)",
                    }}
                  >
                    <span
                      className="grid h-5 w-5 shrink-0 place-items-center rounded-[5px] text-[11px] font-semibold"
                      style={icoStyle[m.icoVariant]}
                    >
                      {m.ico}
                    </span>
                    <span className="font-medium">{m.name}</span>
                    <span style={{ color: "var(--muted-foreground)", fontSize: 10 }}>{m.ver}</span>
                  </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {modalMounted && <AskAIModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />}
    </>
  );
}
