"use client";

import { useEffect, useState } from "react";

function perthTime() {
  return new Date().toLocaleTimeString("en-AU", {
    timeZone: "Australia/Perth",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function Footer() {
  const [clock, setClock] = useState("--:--");

  useEffect(() => {
    const updateClock = () => setClock(perthTime());
    const timeout = window.setTimeout(updateClock, 0);
    const id = window.setInterval(updateClock, 30_000);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(id);
    };
  }, []);

  return (
    <footer
      className="pointer-events-none relative z-[5] flex md:fixed md:bottom-0 md:left-0 md:right-0 items-center justify-between px-5 py-2.5 sm:px-10 sm:py-3.5"
      style={{
        fontFamily: "var(--font-jb-mono)",
        fontSize: 10,
        color: "var(--muted-foreground)",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        borderTop: "1px solid var(--line)",
        background: "var(--footer-fade)",
        backdropFilter: "blur(6px)",
      }}
      role="contentinfo"
    >
      <div className="flex items-center gap-3 sm:gap-5">
        <span>© 2026</span>
        <span style={{ opacity: 0.4 }}>·</span>
        <span>PER {clock}</span>
        <span className="hidden sm:inline" style={{ opacity: 0.4 }}>·</span>
        <span className="hidden sm:inline">v2.0.0</span>
      </div>
      <div className="flex items-center gap-3 sm:gap-5">
        <span className="truncate">github.com/hafiyharizan</span>
        <span className="hidden md:inline" style={{ opacity: 0.4 }}>·</span>
        <span className="hidden md:inline">↓ scroll for work</span>
      </div>
    </footer>
  );
}
