"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { SITE_CONFIG } from "@/lib/constants";
import { ThemePicker } from "@/components/theme-picker";

const NAV_ITEMS = [
  { label: "Home",     href: "#" },
  { label: "About",    href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills",   href: "#skills" },
  { label: "Contact",  href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen]         = useState(false);
  const [contactHover, setContactHover] = useState(false);
  const [active, setActive]             = useState("#");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.001 });

  // Highlight whichever linked section crosses the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id ? `#${entry.target.id}` : "#");
        }
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    document
      .querySelectorAll('main section[id], main section[aria-label="Hero"]')
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className="fixed left-0 right-0 top-0 z-50 border-b"
      style={{
        borderColor: "var(--line)",
        background: "var(--nav-bg)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="flex h-[64px] items-center justify-between px-5 sm:px-10">

        {/* Left: name on mobile, contact pill on desktop */}
        <a href="#" className="text-[15px] font-semibold tracking-tight md:hidden" style={{ color: "var(--foreground)" }}>
          Hafiy<span style={{ color: "var(--accent)" }}>.</span>
        </a>
        <a
          href={`mailto:${SITE_CONFIG.email}`}
          className="hidden md:inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm transition-all duration-200"
          style={{
            fontFamily: "var(--font-jb-mono)",
            fontSize: 12,
            color: contactHover ? "var(--accent)" : "var(--muted)",
            borderColor: contactHover ? "var(--accent-line)" : "var(--line-strong)",
            background: contactHover ? "var(--accent-soft)" : "var(--bg-soft)",
          }}
          onMouseEnter={() => setContactHover(true)}
          onMouseLeave={() => setContactHover(false)}
        >
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-200"
            style={{
              background: contactHover ? "var(--accent)" : "var(--ok)",
              boxShadow: contactHover ? "0 0 10px var(--accent)" : "0 0 10px var(--ok)",
              animation: "pulse-ok 2s ease-in-out infinite",
            }}
          />
          {contactHover ? "Contact me" : "Say hello"}
        </a>

        {/* Center: pill nav — desktop */}
        <ul
          className="hidden items-center gap-0.5 rounded-full border px-1.5 py-1 md:flex"
          style={{
            listStyle: "none",
            borderColor: "var(--line-strong)",
            background: "var(--bg-soft)",
          }}
        >
          {NAV_ITEMS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                aria-current={active === href ? "true" : undefined}
                className="relative inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium text-muted transition-colors duration-150 hover:text-foreground aria-[current]:text-foreground lg:px-4"
              >
                {active === href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full border"
                    style={{ background: "var(--control-active-bg)", borderColor: "var(--accent-line)" }}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Right: resume + theme toggle + mobile hamburger */}
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <a
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-px"
            style={{
              color: "var(--accent-ink)",
              background: "linear-gradient(135deg, var(--accent), var(--accent-hot))",
              boxShadow: "0 6px 18px -8px var(--accent)",
              fontSize: 13,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" />
            </svg>
            Resume
          </a>
          <div className="hidden md:block">
            <ThemePicker />
          </div>

          {/* Mobile hamburger */}
          <button
            className="grid h-9 w-9 place-items-center rounded-lg border md:hidden"
            style={{ borderColor: "var(--line-strong)", background: "var(--bg-soft)", color: "var(--muted)" }}
            onClick={() => setMenuOpen((p) => !p)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            )}
          </button>
        </div>
      </div>

      {/* Reading progress */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-[2px] origin-left"
        style={{ scaleX: progress, background: "linear-gradient(90deg, var(--accent), var(--accent-hot))" }}
      />

      {/* Mobile drawer */}
      <AnimatePresence>
      {menuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-full max-h-[calc(100svh-64px)] overflow-y-auto border-y px-5 py-4 md:hidden"
          style={{ borderColor: "var(--line)", background: "var(--background)" }}
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center py-3"
              style={{
                fontFamily: "var(--font-jb-mono)",
                fontSize: 13,
                color: active === href ? "var(--accent)" : "var(--muted)",
                borderBottom: "1px solid var(--line)",
              }}
            >
              {label}
            </a>
          ))}
          <ThemePicker mode="mobile" />
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="mt-5 inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm"
            style={{ borderColor: "var(--line-strong)", background: "var(--bg-soft)", color: "var(--muted)", fontFamily: "var(--font-jb-mono)", fontSize: 12 }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--ok)", boxShadow: "0 0 8px var(--ok)" }} />
            Contact me
          </a>
        </motion.nav>
      )}
      </AnimatePresence>
    </header>
  );
}
