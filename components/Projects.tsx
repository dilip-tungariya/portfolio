"use client";

const projects = [
  {
    title: "Aconex – Excel Upload System",
    subtitle: "Full-Stack Bulk Data Pipeline",
    description: "Full-stack Excel/CSV bulk upload application with atomic PostgreSQL transactions, exponential backoff retry per batch, and configurable webhook triggers post-upload.",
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
    description: "Scalable enterprise ticketing platform with Redis caching cutting database load by 40% and Socket.IO enabling instant ticket status updates with 99.9% uptime.",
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
    subtitle: "Inventory Management System",
    description: "Full-stack inventory management for Reliance's piping fabrication division. Micro-service architecture, Elasticsearch-powered catalog search, and 95% client approval rate.",
    highlights: [
      "30% faster part retrieval via micro-service architecture",
      "Elasticsearch catalog search across thousands of parts",
      "Real-time notifications via Socket.IO",
      "95% client approval rate through accurate part verification",
    ],
    tags: ["Nest.js", "Express.js", "Angular 16+", "Elasticsearch", "Socket.IO", "Git"],
    color: "#a78bfa",
    icon: "🏭",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <span className="eyebrow">Work</span>
        <h2 className="section-title">Featured Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div key={p.title} className="card p-6 flex flex-col">
              {/* Card top */}
              <div className="flex items-start justify-between gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${p.color}20`, border: `1px solid ${p.color}40` }}>
                  {p.icon}
                </div>
                <span className="text-xs px-2.5 py-1 rounded font-semibold tracking-wide text-right leading-tight"
                  style={{ color: p.color, background: `${p.color}15`, border: `1px solid ${p.color}30`, fontFamily: "var(--font-mono)" }}>
                  {p.subtitle}
                </span>
              </div>

              <h3 className="text-[#e8e8f0] font-bold text-base mb-2" style={{ fontFamily: "var(--font-display)" }}>{p.title}</h3>
              <p className="text-[#8888aa] text-sm leading-relaxed mb-4">{p.description}</p>

              <ul className="flex flex-col gap-2 mb-5 flex-1">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-xs text-[#8888aa] leading-relaxed">
                    <span className="flex-shrink-0" style={{ color: p.color }}>✓</span> {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#1e1e2e]">
                {p.tags.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
