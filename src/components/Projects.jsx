import React, { useState } from "react";
import { portfolioData } from "../data/portfolioData";
import ProjectModal from "./ProjectModal";
import { 
  Server, 
  Bot, 
  ShieldCheck, 
  Database, 
  ArrowUpRight, 
  Sparkles, 
  Code2, 
  ExternalLink,
  Cpu,
  Flame
} from "lucide-react";

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  const flagship = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section" style={{ backgroundColor: "rgba(15, 23, 42, 0.2)" }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Code2 size={14} />
            <span>Featured Work</span>
          </div>
          <h2 className="section-title">Projects & Systems</h2>
          <p className="section-subtitle">
            Engineered backend architectures, secure RESTful APIs, and AI integrations created with Node.js, Express, MongoDB, and Gemini AI.
          </p>
        </div>

        {/* Flagship Project Spotlight (Formoptix) */}
        {flagship && (
          <div
            className="glass-card"
            style={{
              padding: "2.5rem",
              borderRadius: "var(--radius-xl)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              background: "linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(9, 13, 22, 0.95) 100%)",
              marginBottom: "3.5rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Top Glow Ribbon */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "3px",
                background: "linear-gradient(90deg, #10b981, #06b6d4, #3b82f6)",
              }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "2.5rem",
                alignItems: "center",
              }}
              className="flagship-grid"
            >
              {/* Left Column: Details & CV Highlights */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      padding: "0.3rem 0.75rem",
                      borderRadius: "var(--radius-full)",
                      background: "rgba(16, 185, 129, 0.15)",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                      color: "var(--accent-emerald)",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    <Flame size={14} />
                    <span>Featured Flagship Project</span>
                  </span>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                    2025 - 2026
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "2.2rem",
                    fontWeight: 800,
                    color: "var(--text-primary)",
                    marginBottom: "0.6rem",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {flagship.title}
                </h3>

                <p
                  style={{
                    fontSize: "1.05rem",
                    color: "var(--accent-cyan)",
                    fontWeight: 500,
                    marginBottom: "1.25rem",
                    lineHeight: 1.5,
                  }}
                >
                  {flagship.tagline}
                </p>

                <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: "1.65", marginBottom: "1.5rem" }}>
                  {flagship.summary}
                </p>

                {/* CV Highlights Bullet Points */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem", marginBottom: "2rem" }}>
                  {flagship.bullets.map((bullet, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.65rem",
                        fontSize: "0.885rem",
                        color: "var(--text-secondary)",
                        lineHeight: 1.5,
                      }}
                    >
                      <span style={{ color: "var(--accent-emerald)", fontWeight: "bold", marginTop: "2px" }}>✓</span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem" }}>
                  {flagship.tags.map((tag, idx) => (
                    <span key={idx} className="tech-tag primary">
                      {tag}
                    </span>
                  ))}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                  <button
                    onClick={() => setSelectedProject(flagship)}
                    className="btn btn-primary"
                  >
                    <span>Inspect Architecture & Endpoints</span>
                    <ArrowUpRight size={16} />
                  </button>
                  <a href="#api-playground" className="btn btn-secondary">
                    <span>Live API Playground</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Code & Architecture Preview */}
              <div>
                <div
                  className="code-block"
                  style={{
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.6)",
                    border: "1px solid rgba(16, 185, 129, 0.2)",
                  }}
                >
                  <div className="code-header">
                    <div className="code-dots">
                      <span className="code-dot red" />
                      <span className="code-dot yellow" />
                      <span className="code-dot green" />
                    </div>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                      formoptix/controllers/aiFitnessController.js
                    </span>
                  </div>
                  <div className="code-body" style={{ fontSize: "0.8rem", lineHeight: "1.65" }}>
                    <span style={{ color: "#94a3b8" }}>// Gemini AI + LangChain Fitness Chat Pipeline</span>
                    <br />
                    <span style={{ color: "#c084fc" }}>import</span> &#123; GoogleGenerativeAI &#125; <span style={{ color: "#c084fc" }}>from</span> <span style={{ color: "#34d399" }}>"@google/generative-ai"</span>;
                    <br />
                    <span style={{ color: "#c084fc" }}>import</span> &#123; ChatPromptTemplate &#125; <span style={{ color: "#c084fc" }}>from</span> <span style={{ color: "#34d399" }}>"@langchain/core/prompts"</span>;
                    <br />
                    <span style={{ color: "#c084fc" }}>import</span> WorkoutRecord <span style={{ color: "#c084fc" }}>from</span> <span style={{ color: "#34d399" }}>"../models/Workout.js"</span>;
                    <br />
                    <br />
                    <span style={{ color: "#60a5fa" }}>export const</span> <span style={{ color: "#fbbf24" }}>generateWorkoutAdvice</span> = <span style={{ color: "#60a5fa" }}>async</span> (req, res) =&gt; &#123;
                    <br />
                    &nbsp;&nbsp;<span style={{ color: "#c084fc" }}>const</span> &#123; userId, prompt &#125; = req.body;
                    <br />
                    &nbsp;&nbsp;<span style={{ color: "#94a3b8" }}>// Fetch user history from MongoDB</span>
                    <br />
                    &nbsp;&nbsp;<span style={{ color: "#c084fc" }}>const</span> history = <span style={{ color: "#60a5fa" }}>await</span> WorkoutRecord.<span style={{ color: "#38bdf8" }}>find</span>(&#123; user: userId &#125;);
                    <br />
                    <br />
                    &nbsp;&nbsp;<span style={{ color: "#94a3b8" }}>// LangChain prompt with Gemini LLM</span>
                    <br />
                    &nbsp;&nbsp;<span style={{ color: "#c084fc" }}>const</span> aiResponse = <span style={{ color: "#60a5fa" }}>await</span> geminiModel.<span style={{ color: "#38bdf8" }}>invoke</span>(&#123;
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;history: JSON.stringify(history),
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;query: prompt,
                    <br />
                    &nbsp;&nbsp;&#125;);
                    <br />
                    <br />
                    &nbsp;&nbsp;<span style={{ color: "#c084fc" }}>return</span> res.<span style={{ color: "#38bdf8" }}>status</span>(<span style={{ color: "#f87171" }}>200</span>).<span style={{ color: "#38bdf8" }}>json</span>(&#123;
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;success: <span style={{ color: "#34d399" }}>true</span>,
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;data: aiResponse.content,
                    <br />
                    &nbsp;&nbsp;&#125;);
                    <br />
                    &#125;;
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Additional Projects Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "1.75rem",
          }}
        >
          {otherProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card"
              style={{
                padding: "2rem",
                borderRadius: "var(--radius-lg)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      color: "var(--accent-emerald)",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {project.category}
                  </span>
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "8px",
                      background: "rgba(255, 255, 255, 0.04)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {project.category.includes("Security") ? (
                      <ShieldCheck size={18} />
                    ) : project.category.includes("AI") ? (
                      <Bot size={18} />
                    ) : (
                      <Database size={18} />
                    )}
                  </div>
                </div>

                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.4rem" }}>
                  {project.title}
                </h3>

                <p style={{ fontSize: "0.85rem", color: "var(--accent-cyan)", fontWeight: 500, marginBottom: "0.9rem" }}>
                  {project.tagline}
                </p>

                <p style={{ fontSize: "0.885rem", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "1.25rem" }}>
                  {project.summary}
                </p>
              </div>

              <div>
                {/* Tech Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.25rem" }}>
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="btn btn-secondary btn-sm"
                  style={{ width: "100%" }}
                >
                  <span>View Details & API</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </div>

      <style>{`
        @media (min-width: 992px) {
          .flagship-grid {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
      `}</style>
    </section>
  );
}
