"use client";

export default function Contact() {
  return (
    <section id="contact" className="section-pad">
      <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
        <span className="eyebrow">Let&apos;s Connect</span>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, color: "var(--text)", lineHeight: 1.2, marginBottom: 18 }}>
          Got a project?{" "}
          <span className="gradient-text">Let&apos;s build it together.</span>
        </h2>
        <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: 15, marginBottom: 36, maxWidth: 500, margin: "0 auto 36px" }}>
          Whether you&apos;re looking for a full-stack engineer, need help architecting a scalable backend,
          or want to discuss a freelance opportunity — my inbox is open.
        </p>

        <a href="mailto:tungariyadilip4@gmail.com" className="btn-primary" style={{ fontSize: 16 }}>
          Say Hello ✉
        </a>

        {/* Resume card */}
        <div className="card resume-card" style={{ margin: "32px auto 0", padding: "20px 24px", maxWidth: 520, textAlign: "left" }}>
          <div>
            <p style={{ color: "var(--text)", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14 }}>Dilip Tungariya — Resume</p>
            <p style={{ color: "var(--muted)", fontSize: 12, marginTop: 4 }}>Software Engineer · Full Stack · Mumbai</p>
          </div>
          {/* Single download button only — no new tab */}
          <a href="/Dilip_Tungariya_Resume.pdf" download="Dilip_Tungariya_Resume.pdf"
            style={{ display: "flex", alignItems: "center", gap: 7, background: "#6c63ff", color: "#fff", padding: "10px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap", transition: "background 0.2s", flexShrink: 0 }}
            onMouseEnter={e => e.currentTarget.style.background = "#5a54e0"}
            onMouseLeave={e => e.currentTarget.style.background = "#6c63ff"}>
            Download
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </a>
        </div>

        {/* Contact links */}
        <div className="contact-links">
          {[
            { label: "LinkedIn",                      href: "https://www.linkedin.com/in/diliptungariya", color: "#0a66c2" },
            { label: "tungariyadilip4@gmail.com",     href: "mailto:tungariyadilip4@gmail.com",          color: "#6c63ff" },
            { label: "+91 9326328168",                href: "tel:+919326328168",                         color: "#00d4aa" },
          ].map(({ label, href, color }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
              style={{ color: "var(--muted)", fontSize: 13, textDecoration: "none", transition: "color 0.2s", wordBreak: "break-word" }}
              onMouseEnter={e => e.currentTarget.style.color = color}
              onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}>
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="footer-row" style={{ maxWidth: 1200, margin: "64px auto 0", paddingTop: 28, borderTop: "1px solid var(--border)" }}>
        <span className="gradient-text" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>DT</span>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--muted)" }}>
          © {new Date().getFullYear()} Dilip Tungariya · Built with Next.js & Three.js
        </p>
      </div>
    </section>
  );
}
