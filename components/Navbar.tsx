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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0a0a0f]/90 border-b border-[#6c63ff]/20 backdrop-blur-md" : "bg-transparent border-b border-transparent"}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
        <span className="gradient-text font-bold text-xl" style={{ fontFamily: "var(--font-display)" }}>DT</span>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="text-[#8888aa] text-sm font-medium hover:text-[#e8e8f0] transition-colors duration-200 tracking-wide">
              {l}
            </a>
          ))}
          {/* View Resume */}
          <a href="/Dilip_Tungariya_Resume.pdf" target="_blank" rel="noreferrer"
            className="text-[#8888aa] text-sm font-medium hover:text-[#e8e8f0] transition-colors duration-200 tracking-wide">
            Resume ↗
          </a>
          {/* Download Resume */}
          <a href="/Dilip_Tungariya_Resume.pdf" download="Dilip_Tungariya_Resume.pdf"
            className="bg-[#6c63ff]/15 border border-[#6c63ff]/40 text-[#6c63ff] px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#6c63ff]/25 transition-colors flex items-center gap-1.5">
            <span>Resume</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </a>
        </div>

        {/* Mobile burger */}
        <button className="md:hidden text-[#e8e8f0] text-2xl bg-transparent border-none cursor-pointer p-1"
          onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0a0a0f]/98 border-t border-[#6c63ff]/20 px-5 py-5 flex flex-col gap-5">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              className="text-[#8888aa] text-base hover:text-[#e8e8f0] transition-colors">
              {l}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-2 pt-4 border-t border-[#1e1e2e]">
            <a href="/Dilip_Tungariya_Resume.pdf" target="_blank" rel="noreferrer"
              onClick={() => setOpen(false)}
              className="text-center border border-[#6c63ff]/40 text-[#6c63ff] py-3 rounded-lg text-sm font-semibold hover:bg-[#6c63ff]/10 transition-colors">
              View Resume ↗
            </a>
            <a href="/Dilip_Tungariya_Resume.pdf" download="Dilip_Tungariya_Resume.pdf"
              onClick={() => setOpen(false)}
              className="text-center bg-[#6c63ff] text-white py-3 rounded-lg text-sm font-semibold hover:bg-[#5a54e0] transition-colors flex items-center justify-center gap-2">
              Download Resume
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
