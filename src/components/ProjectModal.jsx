import React, { useEffect } from "react";
import { X, CheckCircle2, Server, Layers, Cpu, Code2, Sparkles, ExternalLink } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        backgroundColor: "rgba(4, 7, 13, 0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        animation: "fadeIn 0.2s ease-out",
      }}
      onClick={onClose}
    >
      <div
        className="glass-card"
        style={{
          width: "100%",
          maxWidth: "760px",
          maxHeight: "90vh",
          overflowY: "auto",
          backgroundColor: "#0d1322",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: "var(--radius-xl)",
          padding: "2rem",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8)",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "1.5rem",
            right: "1.5rem",
            background: "rgba(255, 255, 255, 0.06)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text-secondary)",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "#fff";
            e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "var(--text-secondary)";
            e.currentTarget.style.background = "rgba(255, 255, 255, 0.06)";
          }}
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div style={{ marginBottom: "1.5rem" }}>
          <span
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              color: "var(--accent-emerald)",
              display: "inline-block",
              marginBottom: "0.4rem",
            }}
          >
            {project.category}
          </span>
          <h3 style={{ fontSize: "1.85rem", fontWeight: 800, color: "var(--text-primary)", marginBottom: "0.5rem" }}>
            {project.title}
          </h3>
          <p style={{ fontSize: "1.05rem", color: "var(--accent-cyan)", fontWeight: 500 }}>
            {project.tagline}
          </p>
        </div>

        {/* Overview Summary */}
        <div
          style={{
            background: "rgba(15, 23, 42, 0.6)",
            padding: "1.25rem",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border-subtle)",
            marginBottom: "1.75rem",
            fontSize: "0.95rem",
            lineHeight: 1.6,
            color: "var(--text-secondary)",
          }}
        >
          {project.summary}
        </div>

        {/* Key Engineering Details (From CV) */}
        <div style={{ marginBottom: "1.75rem" }}>
          <h4
            style={{
              fontSize: "1.05rem",
              fontWeight: 700,
              color: "var(--text-primary)",
              marginBottom: "0.85rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <CheckCircle2 size={18} color="var(--accent-emerald)" />
            <span>Key Engineering Implementations</span>
          </h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            {project.bullets.map((bullet, idx) => (
              <li
                key={idx}
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  fontSize: "0.9rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.55,
                }}
              >
                <span
                  style={{
                    color: "var(--accent-emerald)",
                    fontWeight: "bold",
                    flexShrink: 0,
                    marginTop: "2px",
                  }}
                >
                  •
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Mock Endpoints API Architecture */}
        {project.mockEndpoints && (
          <div style={{ marginBottom: "1.75rem" }}>
            <h4
              style={{
                fontSize: "1.05rem",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: "0.85rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <Server size={18} color="var(--accent-cyan)" />
              <span>API Endpoints Architecture</span>
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {project.mockEndpoints.map((ep, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.6rem 0.9rem",
                    borderRadius: "6px",
                    background: "#080c14",
                    border: "1px solid rgba(255, 255, 255, 0.05)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.825rem",
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      fontWeight: 700,
                      color: ep.method === "POST" ? "#f59e0b" : ep.method === "GET" ? "#10b981" : ep.method === "DELETE" ? "#ef4444" : "#38bdf8",
                      padding: "0.15rem 0.4rem",
                      borderRadius: "4px",
                      background: "rgba(255, 255, 255, 0.05)",
                      fontSize: "0.75rem",
                    }}
                  >
                    {ep.method}
                  </span>
                  <span style={{ color: "#f8fafc", fontWeight: 600 }}>{ep.path}</span>
                  <span style={{ color: "#64748b", marginLeft: "auto", fontSize: "0.775rem", fontFamily: "var(--font-sans)" }}>
                    {ep.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Badges */}
        <div>
          <h4
            style={{
              fontSize: "0.95rem",
              fontWeight: 700,
              color: "var(--text-primary)",
              marginBottom: "0.65rem",
            }}
          >
            Technologies Used
          </h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {project.tags.map((tag, idx) => (
              <span key={idx} className="tech-tag primary">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
