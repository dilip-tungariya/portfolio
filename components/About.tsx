"use client";

const highlights = [
  { icon: "⚡", title: "Performance First", desc: "40% query time reduction through Redis caching and SQL optimization" },
  { icon: "🔄", title: "Real-Time Systems", desc: "Socket.IO powered live updates with 99.9% uptime" },
  { icon: "🏗️", title: "Clean Architecture", desc: "Micro-service patterns with NestJS and dependency injection" },
  { icon: "🤖", title: "AI-Augmented Dev", desc: "Shipping faster with Claude, GitHub Copilot, and ChatGPT" },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: text */}
          <div>
            <span className="eyebrow">About Me</span>
            <h2 className="section-title">
              Building systems that{" "}
              <span className="gradient-text">scale under pressure</span>
            </h2>
            <p className="text-[#8888aa] leading-relaxed text-sm sm:text-base mb-4">
              I&apos;m a Full Stack Developer based in Mumbai with 3+ years of experience building enterprise-grade
              applications. My work spans real-time ticketing platforms, inventory management systems, and
              data-intensive bulk processing pipelines.
            </p>
            <p className="text-[#8888aa] leading-relaxed text-sm sm:text-base mb-8">
              Currently at Tech Mahindra, I architect solutions using Nest.js and Angular for chemical industry
              clients. I&apos;m passionate about performance optimization, clean architecture, and leveraging AI tools
              to ship faster without sacrificing quality.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="mailto:tungariyadilip4@gmail.com"
                className="bg-[#6c63ff]/12 border border-[#6c63ff]/30 text-[#6c63ff] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#6c63ff]/22 transition-colors">
                ✉ Email Me
              </a>
              <a href="https://www.linkedin.com/in/diliptungariya" target="_blank" rel="noreferrer"
                className="bg-[#00d4aa]/08 border border-[#00d4aa]/30 text-[#00d4aa] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#00d4aa]/15 transition-colors">
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Right: highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map(({ icon, title, desc }) => (
              <div key={title} className="card p-5">
                <div className="text-2xl mb-3">{icon}</div>
                <h3 className="text-[#e8e8f0] font-semibold text-sm mb-2" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
                <p className="text-[#8888aa] text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
