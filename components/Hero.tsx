"use client";
import dynamic from "next/dynamic";

const ThreeScene = dynamic(() => import("./ThreeScene"), { ssr: false });

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* 3D canvas */}
      <div className="absolute inset-0">
        <ThreeScene />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, rgba(10,10,15,0.92) 0%, rgba(10,10,15,0.75) 55%, rgba(10,10,15,0.2) 100%)" }} />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 pt-24 pb-16">
        <span className="eyebrow">Hello, I&apos;m</span>

        <h1 className="font-bold leading-[1.08] mb-4 text-[#e8e8f0]"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.6rem, 7vw, 5rem)" }}>
          Dilip<br />
          <span className="gradient-text">Tungariya</span>
        </h1>

        <p className="text-[#8888aa] max-w-md leading-relaxed mb-3"
          style={{ fontSize: "clamp(0.95rem, 2vw, 1.15rem)" }}>
          Software Engineer building scalable full-stack systems.
        </p>
        <p className="text-[#6c63ff] text-xs sm:text-sm mb-8 sm:mb-10"
          style={{ fontFamily: "var(--font-mono)" }}>
          Node.js · Nest.js · Angular · Next.js · TypeScript
        </p>

        {/* Primary CTAs */}
        <div className="flex flex-wrap gap-3 sm:gap-4 mb-4">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-outline">Get in Touch</a>
        </div>

        {/* Resume CTAs */}
        <div className="flex flex-wrap gap-3 sm:gap-4 mb-12 sm:mb-16">
          <a href="/Dilip_Tungariya_Resume.pdf" target="_blank" rel="noreferrer"
            className="flex items-center gap-2 text-[#8888aa] text-sm hover:text-[#e8e8f0] transition-colors duration-200 underline underline-offset-4 decoration-[#8888aa]/40">
            View Resume ↗
          </a>
          <a href="/Dilip_Tungariya_Resume.pdf" download="Dilip_Tungariya_Resume.pdf"
            className="flex items-center gap-1.5 text-[#00d4aa] text-sm hover:text-[#00d4aa]/80 transition-colors duration-200 underline underline-offset-4 decoration-[#00d4aa]/40">
            Download PDF
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-8 sm:gap-12">
          {[["3+", "Years Experience"], ["10+", "Projects Delivered"], ["5", "AI Tools Used"]].map(([num, label]) => (
            <div key={label}>
              <p className="gradient-text font-bold" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem, 4vw, 2.2rem)" }}>{num}</p>
              <p className="text-[#8888aa] text-xs sm:text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 opacity-40">
        <div className="w-px h-14" style={{ background: "linear-gradient(to bottom, transparent, #6c63ff)" }} />
        <p className="text-[#8888aa] text-[9px] tracking-widest" style={{ fontFamily: "var(--font-mono)" }}>SCROLL</p>
      </div>
    </section>
  );
}
