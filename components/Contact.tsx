"use client";
export default function Contact() {
  return (
    <section id="contact" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#00d4aa", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Let&apos;s Connect</p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "#e8e8f0", marginBottom: 20, lineHeight: 1.2 }}>
          Got a project?<br />
          <span style={{ background: "linear-gradient(135deg,#6c63ff,#00d4aa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Let&apos;s build it together.</span>
        </h2>
        <p style={{ color: "#8888aa", lineHeight: 1.8, fontSize: 15, marginBottom: 48 }}>
          Whether you&apos;re looking for a full-stack engineer, need help architecting a scalable backend, or want to discuss a freelance opportunity — my inbox is open.
        </p>

        <a href="mailto:tungariyadilip4@gmail.com"
          style={{ display: "inline-block", background: "linear-gradient(135deg,#6c63ff,#5a54e0)", color: "#fff", padding: "16px 40px", borderRadius: 8, fontWeight: 700, fontSize: 16, textDecoration: "none", boxShadow: "0 8px 30px rgba(108,99,255,0.4)", transition: "transform 0.2s, box-shadow 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(108,99,255,0.55)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(108,99,255,0.4)"; }}
        >
          Say Hello ✉
        </a>

        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 48 }}>
          {[
            { label: "LinkedIn", href: "https://www.linkedin.com/in/diliptungariya", color: "#0a66c2" },
            { label: "Email", href: "mailto:tungariyadilip4@gmail.com", color: "#6c63ff" },
            { label: "+91 9326328168", href: "tel:+919326328168", color: "#00d4aa" },
          ].map(({ label, href, color }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
              style={{ color: "#8888aa", fontSize: 13, textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.color = color}
              onMouseLeave={e => e.currentTarget.style.color = "#8888aa"}
            >{label}</a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ maxWidth: 1200, margin: "80px auto 0", paddingTop: 32, borderTop: "1px solid #1e1e2e", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, background: "linear-gradient(135deg,#6c63ff,#00d4aa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>DT</span>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#8888aa" }}>
          © {new Date().getFullYear()} Dilip Tungariya · Built with Next.js & Three.js
        </p>
      </div>
    </section>
  );
}
