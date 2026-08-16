import React from "react";
import { portfolioData } from "../data/portfolioData";
import { Terminal, ArrowUp, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        backgroundColor: "#05080f",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        padding: "3.5rem 0 2rem 0",
        position: "relative",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "2.5rem",
            marginBottom: "2.5rem",
          }}
          className="footer-grid"
        >
          {/* Brand Column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.8rem" }}>
              <div
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "8px",
                  background: "var(--gradient-accent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#090d16",
                }}
              >
                <Terminal size={18} strokeWidth={2.5} />
              </div>
              <span style={{ fontWeight: 800, fontSize: "1.2rem", color: "var(--text-primary)" }}>
                Abdul<span style={{ color: "var(--accent-emerald)" }}>Wahab</span>
              </span>
            </div>
            <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", maxWidth: "340px", lineHeight: "1.6" }}>
              Web Developer & Software Engineering student at International Islamic University Islamabad.
            </p>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.8rem" }}>
              Quick Navigation
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
              <a href="#about" style={{ transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-emerald)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}>
                About Journey
              </a>
              <a href="#skills" style={{ transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-emerald)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}>
                Technical Skills
              </a>
              <a href="#experience" style={{ transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-emerald)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}>
                Experience & Education
              </a>
              <a href="#contact" style={{ transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-emerald)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}>
                Contact & WhatsApp
              </a>
            </div>
          </div>

          {/* Connect Details */}
          <div>
            <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.8rem" }}>
              Contact Details
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Mail size={15} color="var(--accent-emerald)" />
                <span>{personal.email}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Phone size={15} color="var(--accent-cyan)" />
                <span>{personal.phoneDisplay}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <MapPin size={15} color="var(--accent-emerald)" />
                <span>{personal.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            paddingTop: "1.5rem",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            fontSize: "0.8125rem",
            color: "var(--text-muted)",
          }}
        >
          <div>
            © {new Date().getFullYear()} Abdul Wahab. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="btn btn-secondary btn-sm"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
          >
            <span>Back to Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 1.5fr 1fr 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
