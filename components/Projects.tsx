"use client";
const projects = [
  {
    title: "Aconex – Excel Upload System",
    subtitle: "Full-Stack Bulk Data Pipeline",
    description: "Built a full-stack Excel/CSV bulk upload application with atomic PostgreSQL transactions, exponential backoff retry per batch, and configurable webhook triggers. Features drag-and-drop upload with real-time progress tracking.",
    highlights: ["Atomic all-or-nothing inserts with auto-rollback on failure", "Exponential backoff retry for transient DB errors", "Session GUID-based webhook integration post-upload", "Drag-and-drop UI with real-time batch progress"],
    tags: ["Next.js 15", "React 19", "TypeScript", "PostgreSQL", "Node.js", "XLSX", "Tailwind CSS"],
    color: "#6c63ff",
    icon: "📊",
  },
  {
    title: "Enterprise Ticketing Platform",
    subtitle: "Real-Time Support System",
    description: "Scalable enterprise ticketing platform with Redis caching cutting database load by 40% and Socket.IO enabling instant ticket status updates with 99.9% uptime. Comprehensive Jest test suite for reliability.",
    highlights: ["40% database load reduction via Redis caching", "Real-time updates with Socket.IO (99.9% uptime)", "30% improved page load via RxJS optimization", "Full Jest unit, integration, and E2E coverage"],
    tags: ["Node.js", "Angular 10+", "MSSQL", "Redis", "Socket.IO", "RxJS", "Jest"],
    color: "#00d4aa",
    icon: "🎫",
  },
  {
    title: "Reliance R-PFS",
    subtitle: "Inventory Management System",
    description: "Full-stack inventory management for Reliance's piping fabrication division. Micro-service architecture in Nest.js, Elasticsearch-powered catalog search, and real-time notifications achieving a 95% client approval rate.",
    highlights: ["30% faster part retrieval via micro-service architecture", "Elasticsearch catalog search across thousands of parts", "Real-time notifications via Socket.IO", "95% client approval rate"],
    tags: ["Nest.js", "Express.js", "Angular 16+", "Elasticsearch", "Socket.IO", "Git"],
    color: "#a78bfa",
    icon: "🏭",
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#00d4aa", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Work</p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 700, color: "#e8e8f0", marginBottom: 60 }}>Featured Projects</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
          {projects.map((p) => (
            <div key={p.title} style={{ background: "#12121a", border: "1px solid #1e1e2e", borderRadius: 16, padding: 28, display: "flex", flexDirection: "column", transition: "border-color 0.3s, transform 0.3s, box-shadow 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${p.color}55`; e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = `0 20px 60px ${p.color}18`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#1e1e2e"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: `${p.color}20`, border: `1px solid ${p.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
                  {p.icon}
                </div>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: p.color, background: `${p.color}15`, border: `1px solid ${p.color}30`, padding: "4px 10px", borderRadius: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {p.subtitle}
                </span>
              </div>

              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700, color: "#e8e8f0", marginBottom: 10 }}>{p.title}</h3>
              <p style={{ fontSize: 13.5, color: "#8888aa", lineHeight: 1.7, marginBottom: 18 }}>{p.description}</p>

              <ul style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 20, flex: 1 }}>
                {p.highlights.map((h) => (
                  <li key={h} style={{ display: "flex", gap: 8, fontSize: 12.5, color: "#8888aa", lineHeight: 1.5 }}>
                    <span style={{ color: p.color, flexShrink: 0 }}>✓</span> {h}
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, borderTop: "1px solid #1e1e2e", paddingTop: 16 }}>
                {p.tags.map(t => (
                  <span key={t} style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "#8888aa", background: "#0a0a0f", border: "1px solid #1e1e2e", padding: "3px 8px", borderRadius: 4 }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
