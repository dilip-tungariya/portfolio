"use client";
import dynamic from "next/dynamic";

const ThreeScene = dynamic(() => import("./ThreeScene"), { ssr: false });

export default function Hero() {
  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0 }}>
        <ThreeScene />
        {/* dark gradient overlay on left so text is readable */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(10,10,15,0.85) 40%, rgba(10,10,15,0.2) 100%)" }} />
      </div>

      <div style={{ position: "relative", zIndex: 10, maxWidth: 1200, margin: "0 auto", padding: "0 24px", paddingTop: 80 }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "#00d4aa", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, opacity: 0.9 }}>
          Hello, I&apos;m
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.8rem, 6vw, 5rem)", fontWeight: 700, lineHeight: 1.1, marginBottom: 16, color: "#e8e8f0" }}>
          Dilip<br />
          <span style={{ background: "linear-gradient(135deg, #6c63ff 0%, #00d4aa 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Tungariya</span>
        </h1>
        <p style={{ fontSize: "clamp(1rem, 2vw, 1.25rem)", color: "#8888aa", maxWidth: 520, lineHeight: 1.7, marginBottom: 12 }}>
          Software Engineer building scalable full-stack systems.
        </p>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "#6c63ff", marginBottom: 40 }}>
          Node.js · Nest.js · Angular · Next.js · TypeScript
        </p>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <a href="#projects" style={{ background: "linear-gradient(135deg,#6c63ff,#5a54e0)", color: "#fff", padding: "14px 32px", borderRadius: 8, fontWeight: 600, fontSize: 15, textDecoration: "none", display: "inline-block", boxShadow: "0 8px 30px rgba(108,99,255,0.4)", transition: "transform 0.2s, box-shadow 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(108,99,255,0.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(108,99,255,0.4)"; }}
          >
            View Projects
          </a>
          <a href="#contact" style={{ border: "1px solid rgba(108,99,255,0.5)", color: "#6c63ff", padding: "14px 32px", borderRadius: 8, fontWeight: 600, fontSize: 15, textDecoration: "none", display: "inline-block", transition: "background 0.2s, border-color 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(108,99,255,0.1)"; e.currentTarget.style.borderColor = "#6c63ff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(108,99,255,0.5)"; }}
          >
            Get in Touch
          </a>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 40, marginTop: 64, flexWrap: "wrap" }}>
          {[["3+", "Years Experience"], ["10+", "Projects Delivered"], ["5", "AI Tools Used"]].map(([num, label]) => (
            <div key={label}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 700, background: "linear-gradient(135deg,#6c63ff,#00d4aa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{num}</p>
              <p style={{ fontSize: 13, color: "#8888aa", marginTop: 2 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0.5 }}>
        <div style={{ width: 1, height: 60, background: "linear-gradient(to bottom, transparent, #6c63ff)", animation: "pulse 2s infinite" }} />
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#8888aa", letterSpacing: "0.1em" }}>SCROLL</p>
      </div>
    </section>
  );
}
