"use client";
import dynamic from "next/dynamic";

const ThreeScene = dynamic(() => import("./ThreeScene"), { ssr: false });

export default function Hero() {
  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0 }}>
        <ThreeScene />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(10,10,15,0.93) 0%, rgba(10,10,15,0.78) 55%, rgba(10,10,15,0.15) 100%)" }} />
      </div>

      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 1200, margin: "0 auto", padding: "96px 20px 64px" }}>
        <style>{`
          @media (min-width: 480px)  { .hero-pad { padding: 96px 28px 64px !important; } }
          @media (min-width: 768px)  { .hero-pad { padding: 96px 40px 64px !important; } }
          @media (min-width: 1024px) { .hero-pad { padding: 96px 48px 64px !important; } }
          .hero-name { font-size: clamp(2.8rem, 8vw, 5.2rem); }
          .hero-sub  { font-size: clamp(0.92rem, 2vw, 1.15rem); }
          .hero-stack { font-size: clamp(0.7rem, 1.5vw, 0.85rem); }
        `}</style>

        <span className="eyebrow">Hello, I&apos;m</span>

        <h1 className="hero-name" style={{ fontFamily: "var(--font-display)", fontWeight: 700, lineHeight: 1.08, marginBottom: 14, color: "var(--text)" }}>
          Dilip<br />
          <span className="gradient-text">Tungariya</span>
        </h1>

        <p className="hero-sub" style={{ color: "var(--muted)", maxWidth: 460, lineHeight: 1.75, marginBottom: 10 }}>
          Software Engineer building scalable full-stack systems.
        </p>
        <p className="hero-stack" style={{ fontFamily: "var(--font-mono)", color: "#6c63ff", marginBottom: 32 }}>
          Node.js · Nest.js · Angular · Next.js · TypeScript
        </p>

        {/* CTAs */}
        <div className="cta-row" style={{ marginBottom: 18 }}>
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact"  className="btn-outline">Get in Touch</a>
        </div>

        {/* Download resume — direct download, no new tab */}
        <div style={{ marginBottom: 52 }}>
          <a href="/Dilip_Tungariya_Resume.pdf" download="Dilip_Tungariya_Resume.pdf"
            style={{ display: "inline-flex", alignItems: "center", gap: 7, color: "#00d4aa", fontSize: 13, fontWeight: 500, textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.color = "#00bfa0"}
            onMouseLeave={e => e.currentTarget.style.color = "#00d4aa"}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download Resume
          </a>
        </div>

        {/* Stats */}
        <div className="hero-stats">
          {[["4+", "Years Experience"], ["10+", "Projects Delivered"], ["5", "AI Tools Used"]].map(([num, label]) => (
            <div key={label}>
              <p className="gradient-text" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(1.6rem, 4vw, 2.2rem)" }}>{num}</p>
              <p style={{ color: "var(--muted)", fontSize: 12, marginTop: 4 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0.4 }}>
        <div style={{ width: 1, height: 52, background: "linear-gradient(to bottom, transparent, #6c63ff)" }} />
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--muted)", letterSpacing: "0.12em" }}>SCROLL</p>
      </div>
    </section>
  );
}
