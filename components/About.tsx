"use client";

const highlights = [
  { icon: "⚡", title: "Performance First",   desc: "40% query time reduction through Redis caching and SQL optimization" },
  { icon: "🔄", title: "Real-Time Systems",   desc: "Socket.IO powered live updates with 99.9% uptime" },
  { icon: "🏗️", title: "Clean Architecture", desc: "Micro-service patterns with NestJS and dependency injection" },
  { icon: "🤖", title: "AI-Augmented Dev",   desc: "Shipping faster with Claude, GitHub Copilot, and ChatGPT" },
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="about-grid">
          {/* Left */}
          <div>
            <span className="eyebrow">About Me</span>
            <h2 className="section-title">
              Building systems that{" "}
              <span className="gradient-text">scale under pressure</span>
            </h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: 15, marginBottom: 14 }}>
              I&apos;m a Full Stack Developer based in Mumbai with 4+ years of experience building
              enterprise-grade applications. My work spans real-time ticketing platforms, inventory
              management systems, and data-intensive bulk processing pipelines.
            </p>
            <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: 15, marginBottom: 32 }}>
              Currently at Tech Mahindra, I architect solutions using Nest.js and Angular for chemical
              industry clients. Passionate about performance optimization, clean architecture, and
              leveraging AI tools to ship faster without sacrificing quality.
            </p>
            <div className="cta-row">
              <a href="mailto:tungariyadilip4@gmail.com"
                style={{ background: "rgba(108,99,255,0.12)", border: "1px solid rgba(108,99,255,0.3)", color: "#6c63ff", padding: "10px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: "none", transition: "background 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(108,99,255,0.22)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(108,99,255,0.12)"}>
                ✉ Email Me
              </a>
              <a href="https://www.linkedin.com/in/diliptungariya" target="_blank" rel="noreferrer"
                style={{ background: "rgba(0,212,170,0.08)", border: "1px solid rgba(0,212,170,0.3)", color: "#00d4aa", padding: "10px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: "none", transition: "background 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(0,212,170,0.16)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(0,212,170,0.08)"}>
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="highlight-grid">
            {highlights.map(({ icon, title, desc }) => (
              <div key={title} className="card" style={{ padding: 20 }}>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{icon}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 600, color: "var(--text)", marginBottom: 6 }}>{title}</h3>
                <p style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
