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
    <section id="experience" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto">
        <span className="eyebrow">Career</span>
        <h2 className="section-title">Work Experience</h2>

        <div className="flex flex-col gap-6">
          {jobs.map((job, i) => (
            <div key={i} className="card p-6 sm:p-8">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                <div>
                  <h3 className="text-[#e8e8f0] font-bold text-base sm:text-lg" style={{ fontFamily: "var(--font-display)" }}>{job.role}</h3>
                  <p className="font-semibold text-sm mt-1" style={{ color: job.color }}>{job.company}</p>
                </div>
                <div className="sm:text-right flex-shrink-0">
                  <p className="text-[#8888aa] text-xs" style={{ fontFamily: "var(--font-mono)" }}>{job.period}</p>
                  <p className="text-[#8888aa] text-xs mt-1">{job.location}</p>
                </div>
              </div>

              {/* Bullets */}
              <ul className="flex flex-col gap-2.5 mb-5">
                {job.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2.5 text-sm text-[#8888aa] leading-relaxed">
                    <span className="flex-shrink-0 mt-0.5" style={{ color: job.color }}>▸</span>
                    {b}
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#1e1e2e]">
                {job.tags.map(t => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded font-mono"
                    style={{ color: job.color, background: `${job.color}18`, border: `1px solid ${job.color}33`, fontFamily: "var(--font-mono)" }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
