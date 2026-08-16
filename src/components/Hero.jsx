import React, { useState } from "react";
import { portfolioData } from "../data/portfolioData";
import { 
  MapPin, 
  Mail, 
  Phone, 
  Copy, 
  Check,
  Send,
  Download,
  FileText
} from "lucide-react";
import profileImg from "../assets/profile.jpg";

export default function Hero() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="hero"
      style={{
        paddingTop: "8.5rem",
        paddingBottom: "4.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Soft Glow */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "550px",
          height: "350px",
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, rgba(6, 182, 212, 0.04) 50%, transparent 70%)",
          filter: "blur(70px)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3.5rem",
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* Left Column: Hero Text & Information */}
          <div>
            <div style={{ marginBottom: "1rem", display: "inline-flex" }}>
              <span className="status-pill">
                <span className="status-dot"></span>
                <span>{personal.availability}</span>
              </span>
            </div>

            {/* Main Title */}
            <h1
              style={{
                fontSize: "clamp(2.5rem, 5.5vw, 3.8rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
                marginBottom: "1rem",
              }}
            >
              Hi, I'm <span style={{ color: "var(--accent-emerald)" }}>{personal.name}</span>
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #ffffff 0%, #cbd5e1 60%, #94a3b8 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {personal.role}
              </span>
            </h1>

            {/* Subtitle / Bio */}
            <p
              style={{
                fontSize: "1.08rem",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                marginBottom: "1.75rem",
                maxWidth: "540px",
              }}
            >
              Motivated Web Development student with a focus on Backend Development using{" "}
              <strong style={{ color: "var(--accent-emerald)" }}>Node.js</strong>. Familiar with JavaScript, Node.js, Express.js, REST APIs, and basic databases. Seeking a Web Development Internship to gain hands-on experience and grow as a Backend Developer.
            </p>

            {/* Quick Contact Badges */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1.2rem",
                marginBottom: "2.2rem",
                fontSize: "0.875rem",
                color: "var(--text-muted)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <MapPin size={16} color="var(--accent-emerald)" />
                <span>{personal.location}</span>
              </div>
              <a
                href={`tel:${personal.phone}`}
                style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "var(--text-secondary)" }}
              >
                <Phone size={16} color="var(--accent-cyan)" />
                <span>{personal.phoneDisplay}</span>
              </a>
              <button
                onClick={handleCopyEmail}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  background: "none",
                  border: "none",
                  color: copied ? "var(--accent-emerald)" : "var(--text-secondary)",
                  cursor: "pointer",
                  fontSize: "0.875rem",
                  padding: 0,
                  fontFamily: "var(--font-sans)",
                }}
                title="Click to copy email"
              >
                <Mail size={16} color="var(--accent-emerald)" />
                <span>{personal.email}</span>
                {copied ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
              </button>
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", alignItems: "center" }}>
              <a href="#contact" className="btn btn-primary btn-lg">
                <span>Contact Me</span>
                <Send size={16} />
              </a>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-lg"
              >
                <FileText size={16} color="var(--accent-emerald)" />
                <span>Download CV</span>
              </a>

              <a
                href={personal.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-emerald btn-lg"
              >
                <span>WhatsApp Chat</span>
              </a>
            </div>

            {/* Micro Stats Banner */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                gap: "1rem",
                marginTop: "2.5rem",
                paddingTop: "1.75rem",
                borderTop: "1px solid var(--border-subtle)",
              }}
            >
              {personal.stats.map((stat, idx) => (
                <div key={idx}>
                  <div
                    style={{
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Clean Profile Image */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
          >
            {/* Ambient backlight glow */}
            <div
              style={{
                position: "absolute",
                width: "360px",
                height: "450px",
                background: "radial-gradient(circle, rgba(16, 185, 129, 0.2) 0%, rgba(6, 182, 212, 0.12) 60%, transparent 80%)",
                filter: "blur(35px)",
                zIndex: 0,
              }}
            />

            {/* Profile Image Container */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                width: "100%",
                maxWidth: "380px",
                borderRadius: "24px",
                overflow: "hidden",
                border: "2px solid rgba(255, 255, 255, 0.12)",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 30px rgba(16, 185, 129, 0.15)",
                backgroundColor: "#0d1322",
                transition: "transform 0.3s ease, border-color 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.borderColor = "rgba(16, 185, 129, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.12)";
              }}
            >
              <img
                src={profileImg}
                alt="Abdul Wahab"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  objectFit: "cover",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 960px) {
          .hero-grid {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
      `}</style>
    </section>
  );
}
