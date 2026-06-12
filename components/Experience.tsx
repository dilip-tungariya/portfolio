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
      "Implemented Angular guards (canActivate, AuthGuard, canLoad) and Kendo UI components",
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
    <section id="experience" style={{ padding: "100px 24px", background: "#0d0d14" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#00d4aa", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Career</p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 700, color: "#e8e8f0", marginBottom: 60 }}>Work Experience</h2>

        <div style={{ position: "relative" }}>
          {/* timeline line */}
          <div style={{ position: "absolute", left: 18, top: 0, bottom: 0, width: 2, background: "linear-gradient(to bottom, #6c63ff, #00d4aa, transparent)" }} className="hidden md:block" />

          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            {jobs.map((job, i) => (
              <div key={i} style={{ display: "flex", gap: 40, position: "relative" }}>
                {/* dot */}
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: job.color, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, boxShadow: `0 0 20px ${job.color}55`, marginTop: 4, zIndex: 1 }} className="hidden md:flex">
                  {i + 1}
                </div>

                <div style={{ flex: 1, background: "#12121a", border: "1px solid #1e1e2e", borderRadius: 14, padding: "28px 32px", transition: "border-color 0.3s, transform 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${job.color}55`; e.currentTarget.style.transform = "translateX(4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#1e1e2e"; e.currentTarget.style.transform = "translateX(0)"; }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
                    <div>
                      <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "#e8e8f0" }}>{job.role}</h3>
                      <p style={{ color: job.color, fontSize: 14, fontWeight: 600, marginTop: 2 }}>{job.company}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#8888aa" }}>{job.period}</p>
                      <p style={{ fontSize: 12, color: "#8888aa", marginTop: 2 }}>{job.location}</p>
                    </div>
                  </div>

                  <ul style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
                    {job.bullets.map((b, j) => (
                      <li key={j} style={{ display: "flex", gap: 10, fontSize: 14, color: "#8888aa", lineHeight: 1.6 }}>
                        <span style={{ color: job.color, flexShrink: 0, marginTop: 4 }}>▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
                    {job.tags.map(t => (
                      <span key={t} style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: job.color, background: `${job.color}18`, border: `1px solid ${job.color}33`, padding: "3px 10px", borderRadius: 4 }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
