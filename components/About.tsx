"use client";
export default function About() {
  return (
    <section id="about" style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="grid-cols-1 md:grid-cols-2">
        <div>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#00d4aa", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>About Me</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 700, color: "#e8e8f0", lineHeight: 1.2, marginBottom: 24 }}>
            Building systems that<br />
            <span style={{ background: "linear-gradient(135deg, #6c63ff, #00d4aa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>scale under pressure</span>
          </h2>
          <p style={{ color: "#8888aa", lineHeight: 1.8, fontSize: 15, marginBottom: 16 }}>
            I&apos;m a Full Stack Developer based in Mumbai with 3+ years of experience building enterprise-grade applications. My work spans real-time ticketing platforms, inventory management systems, and data-intensive bulk processing pipelines.
          </p>
          <p style={{ color: "#8888aa", lineHeight: 1.8, fontSize: 15, marginBottom: 32 }}>
            Currently at Tech Mahindra, I architect solutions using Nest.js and Angular for chemical industry clients. I&apos;m passionate about performance optimization, clean architecture, and leveraging AI tools to ship faster without sacrificing quality.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href="mailto:tungariyadilip4@gmail.com" style={{ background: "rgba(108,99,255,0.12)", border: "1px solid rgba(108,99,255,0.3)", color: "#6c63ff", padding: "10px 20px", borderRadius: 6, fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
              ✉ Email Me
            </a>
            <a href="https://www.linkedin.com/in/diliptungariya" target="_blank" rel="noreferrer" style={{ background: "rgba(0,212,170,0.08)", border: "1px solid rgba(0,212,170,0.3)", color: "#00d4aa", padding: "10px 20px", borderRadius: 6, fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Right: highlights */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[
            { icon: "⚡", title: "Performance First", desc: "40% query time reduction through Redis caching and SQL optimization" },
            { icon: "🔄", title: "Real-Time Systems", desc: "Socket.IO powered live updates with 99.9% uptime" },
            { icon: "🏗️", title: "Clean Architecture", desc: "Micro-service patterns with NestJS and dependency injection" },
            { icon: "🤖", title: "AI-Augmented Dev", desc: "Shipping faster with Claude, GitHub Copilot, and ChatGPT" },
          ].map(({ icon, title, desc }) => (
            <div key={title} style={{ background: "#12121a", border: "1px solid #1e1e2e", borderRadius: 12, padding: 20, transition: "border-color 0.3s, transform 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(108,99,255,0.4)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#1e1e2e"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ fontSize: 24, marginBottom: 10 }}>{icon}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 600, color: "#e8e8f0", marginBottom: 6 }}>{title}</h3>
              <p style={{ fontSize: 12, color: "#8888aa", lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
