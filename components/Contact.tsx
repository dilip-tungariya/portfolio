"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-2xl mx-auto text-center">
        <span className="eyebrow">Let&apos;s Connect</span>
        <h2 className="font-bold text-[#e8e8f0] leading-tight mb-5"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}>
          Got a project?{" "}
          <span className="gradient-text">Let&apos;s build it together.</span>
        </h2>
        <p className="text-[#8888aa] leading-relaxed text-sm sm:text-base mb-10 max-w-lg mx-auto">
          Whether you&apos;re looking for a full-stack engineer, need help architecting a scalable backend,
          or want to discuss a freelance opportunity — my inbox is open.
        </p>

        <a href="mailto:tungariyadilip4@gmail.com" className="btn-primary text-base">
          Say Hello ✉
        </a>

        {/* Resume download block */}
        <div className="mt-10 p-6 rounded-2xl border border-[#1e1e2e] bg-[#12121a] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <p className="text-[#e8e8f0] font-semibold text-sm" style={{ fontFamily: "var(--font-display)" }}>Dilip Tungariya — Resume</p>
            <p className="text-[#8888aa] text-xs mt-1">Software Engineer · Full Stack · Mumbai</p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a href="/Dilip_Tungariya_Resume.pdf" target="_blank" rel="noreferrer"
              className="border border-[#6c63ff]/40 text-[#6c63ff] px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#6c63ff]/10 transition-colors">
              View ↗
            </a>
            <a href="/Dilip_Tungariya_Resume.pdf" download="Dilip_Tungariya_Resume.pdf"
              className="bg-[#6c63ff] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#5a54e0] transition-colors flex items-center gap-1.5">
              Download
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Contact links */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 mt-10">
          {[
            { label: "LinkedIn", href: "https://www.linkedin.com/in/diliptungariya", color: "#0a66c2" },
            { label: "tungariyadilip4@gmail.com", href: "mailto:tungariyadilip4@gmail.com", color: "#6c63ff" },
            { label: "+91 9326328168", href: "tel:+919326328168", color: "#00d4aa" },
          ].map(({ label, href, color }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
              className="text-[#8888aa] text-sm transition-colors duration-200 break-all sm:break-normal"
              onMouseEnter={e => e.currentTarget.style.color = color}
              onMouseLeave={e => e.currentTarget.style.color = "#8888aa"}
            >{label}</a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-[#1e1e2e] flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
        <span className="gradient-text font-bold text-lg" style={{ fontFamily: "var(--font-display)" }}>DT</span>
        <p className="text-[#8888aa] text-xs" style={{ fontFamily: "var(--font-mono)" }}>
          © {new Date().getFullYear()} Dilip Tungariya · Built with Next.js & Three.js
        </p>
      </div>
    </section>
  );
}
