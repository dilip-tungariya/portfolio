"use client";

const groups = [
  { label: "Backend", color: "#6c63ff", skills: ["Node.js", "Nest.js", "Express.js", "REST APIs", "WebSockets", "JWT Auth"] },
  { label: "Frontend", color: "#00d4aa", skills: ["Angular 16+", "Next.js 15", "React 19", "TypeScript", "RxJS", "Tailwind CSS", "Kendo UI"] },
  { label: "Databases & Cache", color: "#a78bfa", skills: ["MSSQL", "PostgreSQL", "Redis", "Elasticsearch"] },
  { label: "DevOps & Tools", color: "#f59e0b", skills: ["Git", "GitLab CI/CD", "Azure DevOps", "Docker", "Postman", "VS Code"] },
  { label: "Real-Time", color: "#ec4899", skills: ["Socket.IO", "WebSockets", "Bull Queues", "Redis Pub/Sub"] },
  { label: "AI Tools", color: "#00d4aa", skills: ["Claude", "Claude Code", "ChatGPT", "Microsoft Copilot", "GitHub Copilot"] },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto">
        <span className="eyebrow">Toolkit</span>
        <h2 className="section-title">Skills & Technologies</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((g) => (
            <div key={g.label} className="card p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: g.color, boxShadow: `0 0 8px ${g.color}` }} />
                <h3 className="text-xs font-semibold tracking-wider uppercase" style={{ color: g.color, fontFamily: "var(--font-display)" }}>{g.label}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.skills.map(s => (
                  <span key={s}
                    className="text-xs text-[#e8e8f0] bg-[#0a0a0f] border border-[#1e1e2e] px-3 py-1.5 rounded-md cursor-default transition-all duration-200 hover:border-current"
                    style={{ ["--hover-color" as string]: g.color }}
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
