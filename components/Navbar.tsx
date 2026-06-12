"use client";
import { useState, useEffect } from "react";

const links = ["About", "Experience", "Projects", "Skills", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        transition: "background 0.3s, border-bottom 0.3s",
        background: scrolled ? "rgba(10,10,15,0.92)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(108,99,255,0.2)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, background: "linear-gradient(135deg,#6c63ff,#00d4aa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          DT
        </span>

        {/* Desktop */}
        <div style={{ display: "flex", gap: 32 }} className="hidden md:flex">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              style={{ color: "#8888aa", fontSize: 14, fontWeight: 500, textDecoration: "none", transition: "color 0.2s", letterSpacing: "0.02em" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#e8e8f0")}
              onMouseLeave={e => (e.currentTarget.style.color = "#8888aa")}
            >{l}</a>
          ))}
          <a href="/resume" style={{ background: "rgba(108,99,255,0.15)", border: "1px solid rgba(108,99,255,0.4)", color: "#6c63ff", padding: "6px 16px", borderRadius: 6, fontSize: 13, fontWeight: 600, textDecoration: "none", transition: "background 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(108,99,255,0.25)")}
            onMouseLeave={e => (e.currentTarget.style.background = "rgba(108,99,255,0.15)")}
          >Resume</a>
        </div>

        {/* Mobile burger */}
        <button className="md:hidden" onClick={() => setOpen(!open)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e8e8f0", fontSize: 22 }}>
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div style={{ background: "rgba(10,10,15,0.98)", borderTop: "1px solid rgba(108,99,255,0.2)", padding: "16px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              style={{ color: "#8888aa", fontSize: 15, textDecoration: "none" }}>{l}</a>
          ))}
        </div>
      )}
    </nav>
  );
}
