"use client";

const jobs = [
  {
    role: "Software Engineer – U2",
    company: "Tech Mahindra",
    period: "May 2025 – Present",
    location: "Mumbai, India",
    color: "#6c63ff",
    bullets: [
      "Designed and developed a Nest.js API for a chemical industry inventory management system, improving data processing efficiency by 25%",
      "Enhanced Angular frontend with RBAC and lazy loading, reducing initial load time by 30% for 50+ contractors",
      "Integrated Elasticsearch with WebSockets for real-time dashboards, reducing manual reconciliation by 40%",
      "Implemented Angular guards (canActivate, AuthGuard, canLoad) and Kendo UI components, increasing security by 20%",
      "Delivered a scalable solution supporting 100+ concurrent users, reducing order processing time by 20%",
    ],
    tags: ["Nest.js", "Angular", "Elasticsearch", "WebSockets", "Kendo UI", "RBAC"],
  },
  {
    role: "Software Engineer",
    company: "SmartConnect Technologies",
    period: "Feb 2025 – Apr 2025",
    location: "Thane, India",
    color: "#00d4aa",
    bullets: [
      "Led full-stack Ticketing Platform development improving ticket resolution efficiency by 35%",
      "Optimized database performance by 40% through SQL query tuning and indexing in MSSQL",
      "Enhanced platform responsiveness by 30% via Redis caching, minimizing redundant DB calls",
      "Implemented real-time ticket updates via Socket.IO, resulting in 20% increase in user satisfaction",
      "Developed REST APIs integrating front-end and third-party services",
    ],
    tags: ["Node.js", "Angular", "MSSQL", "Redis", "Socket.IO", "REST API"],
  },
  {
    role: "Software Engineer",
    company: "SmartConnect Technologies",
    period: "Feb 2022 – Dec 2024",
    location: "Thane, India",
    color: "#a78bfa",
    bullets: [
      "Led full-stack development of a web-based ticketing platform improving user engagement by 25%",
      "Reduced query times by 40% and boosted performance by 30% through Redis caching and query optimization",
      "Designed REST APIs and real-time communication via Socket.IO",
      "Increased code reliability by 30% through Jest unit, integration, and E2E testing",
      "Managed Git-based version control for seamless team collaboration",
    ],
    tags: ["Node.js", "Angular", "Redis", "Socket.IO", "Jest", "Git"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-pad" style={{ background: "#0d0d14" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <span className="eyebrow">Career</span>
        <h2 className="section-title">Work Experience</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {jobs.map((job, i) => (
            <div key={i} className="card" style={{ padding: "24px 24px" }}>
              <div className="exp-header">
                <div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700, color: "var(--text)" }}>{job.role}</h3>
                  <p style={{ color: job.color, fontSize: 13, fontWeight: 600, marginTop: 3 }}>{job.company}</p>
                </div>
                <div style={{ flexShrink: 0 }}>
                  <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--muted)" }}>{job.period}</p>
                  <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 3 }}>{job.location}</p>
                </div>
              </div>

              <ul style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 18 }}>
                {job.bullets.map((b, j) => (
                  <li key={j} style={{ display: "flex", gap: 9, fontSize: 13.5, color: "var(--muted)", lineHeight: 1.65 }}>
                    <span style={{ color: job.color, flexShrink: 0, marginTop: 2 }}>▸</span>{b}
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
                {job.tags.map(t => (
                  <span key={t} className="tag" style={{ color: job.color, background: `${job.color}18`, border: `1px solid ${job.color}33` }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
