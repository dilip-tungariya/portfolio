"use client";

const groups = [
  { label: "Backend",           color: "#6c63ff", skills: ["Node.js", "Nest.js", "Express.js", "REST APIs", "WebSockets", "JWT Auth"] },
  { label: "Frontend",          color: "#00d4aa", skills: ["Angular 16+", "Next.js 15", "React 19", "TypeScript", "RxJS", "Tailwind CSS", "Kendo UI"] },
  { label: "Databases & Cache", color: "#a78bfa", skills: ["MSSQL", "Redis", "Elasticsearch"] },
  { label: "DevOps & Tools",    color: "#f59e0b", skills: ["Git", "GitLab CI/CD", "Postman", "VS Code"] },
  { label: "Real-Time",         color: "#ec4899", skills: ["Socket.IO", "WebSockets", "Bull Queues", "Redis Pub/Sub"] },
  { label: "AI Tools",          color: "#00d4aa", skills: ["Claude", "Claude Code", "ChatGPT", "Microsoft Copilot", "GitHub Copilot"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section-pad" style={{ background: "#0d0d14" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <span className="eyebrow">Toolkit</span>
        <h2 className="section-title">Skills & Technologies</h2>

        <div className="skills-grid">
          {groups.map((g) => (
            <div key={g.label} className="card" style={{ padding: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", flexShrink: 0, background: g.color, boxShadow: `0 0 8px ${g.color}` }} />
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 11, fontWeight: 600, color: g.color, textTransform: "uppercase", letterSpacing: "0.07em" }}>{g.label}</h3>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {g.skills.map(s => (
                  <span key={s}
                    style={{ fontSize: 12, color: "var(--text)", background: "var(--bg)", border: "1px solid var(--border)", padding: "5px 11px", borderRadius: 6, cursor: "default", transition: "border-color 0.2s, color 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = g.color; e.currentTarget.style.color = g.color; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text)"; }}
                  >{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
