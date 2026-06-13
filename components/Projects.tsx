"use client";

const projects = [
  {
    title: "Aconex – Excel Upload System",
    subtitle: "Bulk Data Pipeline",
    description: "Full-stack Excel/CSV bulk upload with atomic PostgreSQL transactions, exponential backoff retry per batch, and configurable webhook triggers post-upload.",
    highlights: [
      "Atomic all-or-nothing inserts with auto-rollback on failure",
      "Exponential backoff retry for transient DB errors",
      "Session GUID-based webhook integration post-upload",
      "Drag-and-drop UI with real-time batch progress tracking",
    ],
    tags: ["Next.js 15", "React 19", "TypeScript", "PostgreSQL", "Node.js", "XLSX", "Tailwind CSS"],
    color: "#6c63ff",
    icon: "📊",
  },
  {
    title: "Enterprise Ticketing Platform",
    subtitle: "Real-Time Support System",
    description: "Scalable ticketing platform with Redis caching cutting DB load by 40% and Socket.IO enabling instant ticket updates with 99.9% uptime.",
    highlights: [
      "40% database load reduction via Redis caching",
      "Real-time updates with Socket.IO at 99.9% uptime",
      "30% improved page load via RxJS stream optimization",
      "Full Jest unit, integration, and E2E test coverage",
    ],
    tags: ["Node.js", "Angular 10+", "MSSQL", "Redis", "Socket.IO", "RxJS", "Jest"],
    color: "#00d4aa",
    icon: "🎫",
  },
  {
    title: "Reliance R-PFS",
    subtitle: "Inventory Management",
    description: "Full-stack inventory management for Reliance's piping fabrication division. Micro-service architecture, Elasticsearch-powered catalog search, 95% client approval.",
    highlights: [
      "30% faster part retrieval via micro-service architecture",
      "Elasticsearch catalog search across thousands of parts",
      "Real-time notifications via Socket.IO",
      "95% client approval rate",
    ],
    tags: ["Nest.js", "Express.js", "Angular 16+", "Elasticsearch", "Socket.IO", "Git"],
    color: "#a78bfa",
    icon: "🏭",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <span className="eyebrow">Work</span>
        <h2 className="section-title">Featured Projects</h2>

        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.title} className="card" style={{ padding: 24, display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, marginBottom: 18 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0, background: `${p.color}20`, border: `1px solid ${p.color}40` }}>
                  {p.icon}
                </div>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: p.color, background: `${p.color}15`, border: `1px solid ${p.color}30`, padding: "4px 9px", borderRadius: 4, textAlign: "right", lineHeight: 1.4 }}>
                  {p.subtitle}
                </span>
              </div>

              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>{p.title}</h3>
              <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7, marginBottom: 14 }}>{p.description}</p>

              <ul style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 16, flex: 1 }}>
                {p.highlights.map((h) => (
                  <li key={h} style={{ display: "flex", gap: 8, fontSize: 12.5, color: "var(--muted)", lineHeight: 1.5 }}>
                    <span style={{ color: p.color, flexShrink: 0 }}>✓</span>{h}
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
                {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
