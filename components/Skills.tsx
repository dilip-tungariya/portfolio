"use client";
const groups = [
  {
    label: "Backend",
    color: "#6c63ff",
    skills: ["Node.js", "Nest.js", "Express.js", "REST APIs", "WebSockets", "JWT Auth"],
  },
  {
    label: "Frontend",
    color: "#00d4aa",
    skills: ["Angular 16+", "Next.js 15", "React 19", "TypeScript", "RxJS", "Tailwind CSS", "Kendo UI"],
  },
  {
    label: "Databases & Cache",
    color: "#a78bfa",
    skills: ["MSSQL", "PostgreSQL", "Redis", "Elasticsearch"],
  },
  {
    label: "DevOps & Tools",
    color: "#f59e0b",
    skills: ["Git", "GitLab CI/CD", "Azure DevOps", "Docker", "Postman", "VS Code"],
  },
  {
    label: "Real-Time",
    color: "#ec4899",
    skills: ["Socket.IO", "WebSockets", "Bull Queues", "Redis Pub/Sub"],
  },
  {
    label: "AI Tools",
    color: "#00d4aa",
    skills: ["Claude", "Claude Code", "ChatGPT", "Microsoft Copilot", "GitHub Copilot"],
  },
];

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "100px 24px", background: "#0d0d14" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#00d4aa", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Toolkit</p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 700, color: "#e8e8f0", marginBottom: 60 }}>Skills & Technologies</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          {groups.map((g) => (
            <div key={g.label} style={{ background: "#12121a", border: "1px solid #1e1e2e", borderRadius: 14, padding: 24, transition: "border-color 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = `${g.color}44`}
              onMouseLeave={e => e.currentTarget.style.borderColor = "#1e1e2e"}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: g.color, boxShadow: `0 0 10px ${g.color}` }} />
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 600, color: g.color, textTransform: "uppercase", letterSpacing: "0.06em" }}>{g.label}</h3>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {g.skills.map(s => (
                  <span key={s} style={{ fontSize: 12.5, color: "#e8e8f0", background: "#0a0a0f", border: "1px solid #1e1e2e", padding: "5px 12px", borderRadius: 6, transition: "border-color 0.2s, color 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = g.color; e.currentTarget.style.color = g.color; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#1e1e2e"; e.currentTarget.style.color = "#e8e8f0"; }}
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
