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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-[#0a0a0f]/95 border-b border-[#6c63ff]/25 backdrop-blur-md" : "bg-transparent border-b border-transparent"
    }`}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 flex items-center justify-between h-16">
        <a href="#" className="gradient-text font-bold text-xl flex-shrink-0" style={{ fontFamily: "var(--font-display)", textDecoration: "none" }}>
          DT
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="text-[#8888aa] text-sm font-medium hover:text-[#e8e8f0] transition-colors duration-200 tracking-wide">
              {l}
            </a>
          ))}
          <div className="w-px h-4 bg-[#1e1e2e]" />
          {/* Direct download — no new tab */}
          <a href="/Dilip_Tungariya_Resume.pdf" download="Dilip_Tungariya_Resume.pdf"
            className="flex items-center gap-1.5 bg-[#6c63ff] hover:bg-[#5a54e0] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 shadow-lg shadow-[#6c63ff]/25">
            Resume
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </a>
        </div>

        <button className="md:hidden text-[#e8e8f0] text-xl bg-transparent border-none cursor-pointer p-2 rounded-lg hover:bg-[#1e1e2e] transition-colors"
          onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0d0d14] border-t border-[#1e1e2e] px-6 py-6 flex flex-col gap-4">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              className="text-[#8888aa] text-base hover:text-[#e8e8f0] transition-colors py-1">
              {l}
            </a>
          ))}
          <div className="h-px bg-[#1e1e2e] my-1" />
          <a href="/Dilip_Tungariya_Resume.pdf" download="Dilip_Tungariya_Resume.pdf"
            onClick={() => setOpen(false)}
            className="text-center bg-[#6c63ff] hover:bg-[#5a54e0] text-white py-3 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2">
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
  );
}
