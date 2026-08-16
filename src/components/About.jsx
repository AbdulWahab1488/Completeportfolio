import React from "react";
import { portfolioData } from "../data/portfolioData";
import { 
  Server, 
  ShieldCheck, 
  Sparkles, 
  GraduationCap, 
  Languages, 
  Code2, 
  Layers
} from "lucide-react";

export default function About() {
  const { personal = {} } = portfolioData;

  const pillars = [
    {
      icon: <Server size={24} color="var(--accent-emerald)" />,
      title: "Backend & API Architecture",
      desc: "Specialized in designing robust RESTful APIs with Node.js and Express.js, utilizing clean routing, middleware design, and async error handling.",
    },
    {
      icon: <ShieldCheck size={24} color="var(--accent-cyan)" />,
      title: "Security & Authentication",
      desc: "Implementing production-grade authentication workflows using JSON Web Tokens (JWT), salted bcrypt password hashing, and role-based route guardrails.",
    },
    {
      icon: <Sparkles size={24} color="var(--accent-amber)" />,
      title: "AI Integration with LangChain",
      desc: "Connecting backend services with modern generative AI models like Google Gemini via LangChain for intelligent conversational and data assistance.",
    },
    {
      icon: <Layers size={24} color="var(--accent-blue)" />,
      title: "Data Modeling with MongoDB",
      desc: "Structuring schemas, relationships, indexing, and CRUD pipelines with MongoDB and Mongoose ODM for reliable data persistence.",
    },
  ];

  return (
    <section id="about" className="section" style={{ backgroundColor: "rgba(15, 23, 42, 0.3)" }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Code2 size={14} />
            <span>Profile & Background</span>
          </div>
          <h2 className="section-title">Backend-First Developer with Full-Stack Versatility</h2>
          <p className="section-subtitle">
            Focused on building clean, high-performance web systems with modern JavaScript, scalable APIs, and AI integrations.
          </p>
        </div>

        {/* Bio Narrative & Key Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "2.5rem",
            marginBottom: "3.5rem",
          }}
          className="about-grid"
        >
          {/* Main Story / CV Bio */}
          <div className="glass-card" style={{ padding: "2.25rem", borderRadius: "var(--radius-lg)" }}>
            <h3
              style={{
                fontSize: "1.4rem",
                fontWeight: 700,
                marginBottom: "1.25rem",
                color: "var(--text-primary)",
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
              }}
            >
              <GraduationCap size={22} color="var(--accent-emerald)" />
              <span>Career Journey & Objective</span>
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", color: "var(--text-secondary)", fontSize: "1rem", lineHeight: "1.7" }}>
              <p>
                I am a passionate Software Engineering student at{" "}
                <strong style={{ color: "var(--text-primary)" }}>International Islamic University, Islamabad</strong>{" "}
                (2022 - 2026), with a clear focus on <strong style={{ color: "var(--accent-emerald)" }}>Backend Engineering</strong>.
              </p>
              <p>
                My development experience is centered around building secure RESTful microservices with <strong>Node.js</strong> and <strong>Express.js</strong>, persisting complex data models via <strong>MongoDB & Mongoose</strong>, and crafting AI-driven chat solutions using <strong>Google Gemini</strong> orchestrated through <strong>LangChain</strong>.
              </p>
              <p>
                Having honed practical full-stack fundamentals at <strong>Solutions Player</strong> and through comprehensive personal projects like <strong>Formoptix</strong>, I am actively seeking a <strong>Web Development Internship</strong> to contribute high quality, reliable code to real-world industrial environments.
              </p>
            </div>

            {/* Language & Location Badges */}
            {personal.languages && personal.languages.length > 0 && (
              <div
                style={{
                  marginTop: "1.75rem",
                  paddingTop: "1.5rem",
                  borderTop: "1px solid var(--border-subtle)",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "1.5rem",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Languages size={18} color="var(--accent-emerald)" />
                  <span style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}>
                    Languages:{" "}
                    {personal.languages.map((l, i) => (
                      <strong key={i} style={{ color: "var(--text-primary)" }}>
                        {l.name} ({l.level}){i < personal.languages.length - 1 ? ", " : ""}
                      </strong>
                    ))}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Core Strengths Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "1.25rem",
            }}
            className="pillars-grid"
          >
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: "1.5rem",
                  borderRadius: "var(--radius-md)",
                  display: "flex",
                  gap: "1.25rem",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    padding: "0.75rem",
                    borderRadius: "12px",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid var(--border-subtle)",
                    flexShrink: 0,
                  }}
                >
                  {pillar.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: "0.35rem", color: "var(--text-primary)" }}>
                    {pillar.title}
                  </h4>
                  <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: "1.55" }}>
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .about-grid {
            grid-template-columns: 1.1fr 1.1fr !important;
          }
          .pillars-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
