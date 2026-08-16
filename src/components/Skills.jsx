import React from "react";
import { portfolioData } from "../data/portfolioData";
import { 
  Server, 
  Database, 
  Code, 
  Layout, 
  Wrench, 
  Cpu
} from "lucide-react";

export default function Skills() {
  const { skills } = portfolioData;

  const getCategoryIcon = (cat) => {
    switch (cat.toLowerCase()) {
      case "backend": return <Server size={18} color="var(--accent-emerald)" />;
      case "database": return <Database size={18} color="var(--accent-cyan)" />;
      case "programming": return <Code size={18} color="var(--accent-amber)" />;
      case "frontend": return <Layout size={18} color="var(--accent-blue)" />;
      case "tools": return <Wrench size={18} color="var(--accent-emerald)" />;
      default: return <Cpu size={18} />;
    }
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Cpu size={14} />
            <span>Technical Skills</span>
          </div>
          <h2 className="section-title">Skills & Competencies</h2>
          <p className="section-subtitle">
            Core technologies and tools from my development training and project experience.
          </p>
        </div>

        {/* Simple & Clean Category Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {skills.map((group, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: "1.75rem",
                borderRadius: "var(--radius-lg)",
                border: "1px solid var(--border-card)",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <div
                  style={{
                    padding: "0.5rem",
                    borderRadius: "8px",
                    background: "rgba(255, 255, 255, 0.04)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {getCategoryIcon(group.category)}
                </div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  {group.category}
                </h3>
              </div>

              {/* Skill Badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.25rem" }}>
                {group.items.map((item, i) => (
                  <span
                    key={i}
                    style={{
                      padding: "0.35rem 0.75rem",
                      borderRadius: "6px",
                      background: "rgba(15, 23, 42, 0.9)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      fontSize: "0.85rem",
                      fontWeight: 500,
                      color: "var(--text-primary)",
                      display: "inline-block",
                    }}
                  >
                    {item}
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
