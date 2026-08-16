import React from "react";
import { portfolioData } from "../data/portfolioData";
import { 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Building2,
  Clock
} from "lucide-react";

export default function ExperienceTimeline() {
  const { experience = [], education = [] } = portfolioData;

  return (
    <section id="experience" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Clock size={14} />
            <span>Trajectory</span>
          </div>
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-subtitle">
            My practical development training, project engineering background, and academic foundation in Software Engineering.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
          }}
          className="timeline-grid"
        >
          {/* Work & Training Column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.75rem" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "rgba(16, 185, 129, 0.15)",
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent-emerald)",
                }}
              >
                <Briefcase size={20} />
              </div>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--text-primary)" }}>
                Experience & Training
              </h3>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", position: "relative" }}>
              {/* Timeline Connector Line */}
              <div
                style={{
                  position: "absolute",
                  top: "20px",
                  bottom: "20px",
                  left: "17px",
                  width: "2px",
                  background: "rgba(255, 255, 255, 0.08)",
                  zIndex: 0,
                }}
              />

              {experience.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-card"
                  style={{
                    padding: "1.75rem",
                    borderRadius: "var(--radius-lg)",
                    position: "relative",
                    zIndex: 1,
                    marginLeft: "2rem",
                  }}
                >
                  {/* Timeline Dot */}
                  <div
                    style={{
                      position: "absolute",
                      left: "-2.55rem",
                      top: "1.75rem",
                      width: "14px",
                      height: "14px",
                      borderRadius: "50%",
                      background: "var(--accent-emerald)",
                      boxShadow: "0 0 10px rgba(16, 185, 129, 0.8)",
                      border: "2px solid #090d16",
                    }}
                  />

                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem", marginBottom: "0.6rem" }}>
                    <div>
                      <h4 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-primary)" }}>
                        {item.title}
                      </h4>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "var(--accent-cyan)", fontSize: "0.9rem", fontWeight: 600, marginTop: "0.2rem" }}>
                        <Building2 size={15} />
                        <span>{item.company}</span>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        padding: "0.25rem 0.65rem",
                        borderRadius: "var(--radius-full)",
                        background: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid var(--border-subtle)",
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      <Calendar size={13} />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
                    <MapPin size={13} />
                    <span>{item.location}</span>
                  </div>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {item.highlights.map((h, i) => (
                        <li
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.55rem",
                            fontSize: "0.885rem",
                            color: "var(--text-secondary)",
                            lineHeight: 1.5,
                          }}
                        >
                          <CheckCircle2 size={15} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: "3px" }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.75rem" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "rgba(6, 182, 212, 0.15)",
                  border: "1px solid rgba(6, 182, 212, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent-cyan)",
                }}
              >
                <GraduationCap size={20} />
              </div>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--text-primary)" }}>
                Academic Background
              </h3>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  top: "20px",
                  bottom: "20px",
                  left: "17px",
                  width: "2px",
                  background: "rgba(255, 255, 255, 0.08)",
                  zIndex: 0,
                }}
              />

              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="glass-card"
                  style={{
                    padding: "1.75rem",
                    borderRadius: "var(--radius-lg)",
                    position: "relative",
                    zIndex: 1,
                    marginLeft: "2rem",
                    border: "1px solid rgba(6, 182, 212, 0.2)",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: "-2.55rem",
                      top: "1.75rem",
                      width: "14px",
                      height: "14px",
                      borderRadius: "50%",
                      background: "var(--accent-cyan)",
                      boxShadow: "0 0 10px rgba(6, 182, 212, 0.8)",
                      border: "2px solid #090d16",
                    }}
                  />

                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem", marginBottom: "0.6rem" }}>
                    <div>
                      <h4 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-primary)" }}>
                        {edu.degree}
                      </h4>
                      <div style={{ color: "var(--accent-emerald)", fontSize: "0.9rem", fontWeight: 600, marginTop: "0.2rem" }}>
                        {edu.institution}
                      </div>
                    </div>

                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        padding: "0.25rem 0.65rem",
                        borderRadius: "var(--radius-full)",
                        background: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid var(--border-subtle)",
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      <Calendar size={13} />
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
                    <MapPin size={13} />
                    <span>{edu.location}</span>
                  </div>

                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: "1.6", marginBottom: "1.2rem" }}>
                    {edu.description}
                  </p>

                  {edu.highlights && edu.highlights.length > 0 && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                      {edu.highlights.map((h, i) => (
                        <div
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            fontSize: "0.85rem",
                            color: "var(--text-primary)",
                          }}
                        >
                          <span style={{ color: "var(--accent-cyan)", fontWeight: "bold" }}>▸</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 960px) {
          .timeline-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
