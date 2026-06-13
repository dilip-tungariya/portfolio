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
    <>
      <style>{`
        .nav-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 64px;
        }
        @media (min-width: 640px)  { .nav-inner { padding: 0 36px; } }
        @media (min-width: 1024px) { .nav-inner { padding: 0 48px; } }

        .nav-links {
          display: none;
          align-items: center;
          gap: 28px;
        }
        @media (min-width: 768px) { .nav-links { display: flex; } }

        .nav-link {
          color: #8888aa;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          letter-spacing: 0.02em;
          transition: color 0.2s;
        }
        .nav-link:hover { color: #e8e8f0; }

        .nav-resume {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #6c63ff;
          color: #ffffff;
          padding: 8px 18px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.2s, transform 0.2s;
          box-shadow: 0 4px 18px rgba(108,99,255,0.35);
          white-space: nowrap;
        }
        .nav-resume:hover { background: #5a54e0; transform: translateY(-1px); }

        .nav-divider {
          width: 1px;
          height: 18px;
          background: #1e1e2e;
        }

        .burger {
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: 1px solid #1e1e2e;
          border-radius: 8px;
          color: #e8e8f0;
          cursor: pointer;
          padding: 6px 10px;
          font-size: 18px;
          transition: background 0.2s;
        }
        .burger:hover { background: #1e1e2e; }
        @media (min-width: 768px) { .burger { display: none; } }

        .mobile-menu {
          background: #0d0d14;
          border-top: 1px solid #1e1e2e;
          padding: 20px 24px 24px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        @media (min-width: 640px) { .mobile-menu { padding: 20px 36px 24px; } }

        .mobile-link {
          color: #8888aa;
          font-size: 15px;
          text-decoration: none;
          padding: 4px 0;
          transition: color 0.2s;
        }
        .mobile-link:hover { color: #e8e8f0; }

        .mobile-resume {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #6c63ff;
          color: #fff;
          padding: 13px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.2s;
          margin-top: 4px;
        }
        .mobile-resume:hover { background: #5a54e0; }
      `}</style>

      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        transition: "background 0.3s, border-color 0.3s, backdrop-filter 0.3s",
        background: scrolled ? "rgba(10,10,15,0.95)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(108,99,255,0.2)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
      }}>
        <div className="nav-inner">
          {/* Logo */}
          <a href="#" style={{ textDecoration: "none", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, background: "linear-gradient(135deg,#6c63ff,#00d4aa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", flexShrink: 0 }}>
            DT
          </a>

          {/* Desktop links */}
          <div className="nav-links">
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
            ))}
            <div className="nav-divider" />
            <a href="/Dilip_Tungariya_Resume.pdf" download="Dilip_Tungariya_Resume.pdf" className="nav-resume">
              Resume
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </a>
          </div>

          {/* Mobile burger */}
          <button className="burger" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="mobile-menu">
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="mobile-link" onClick={() => setOpen(false)}>{l}</a>
            ))}
            <div style={{ height: 1, background: "#1e1e2e" }} />
            <a href="/Dilip_Tungariya_Resume.pdf" download="Dilip_Tungariya_Resume.pdf" className="mobile-resume" onClick={() => setOpen(false)}>
              Download Resume
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </a>
          </div>
        )}
      </nav>
    </>
  );
}
