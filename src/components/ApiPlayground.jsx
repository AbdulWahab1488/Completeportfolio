import React, { useState } from "react";
import { portfolioData } from "../data/portfolioData";
import { 
  Terminal, 
  Play, 
  Check, 
  Copy, 
  Server, 
  RefreshCw, 
  CheckCircle,
  Clock,
  Sparkles
} from "lucide-react";

export default function ApiPlayground() {
  const { apiPlaygroundEndpoints } = portfolioData;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeResponse, setActiveResponse] = useState(apiPlaygroundEndpoints[0].response);
  const [latency, setLatency] = useState(22);

  const currentEndpoint = apiPlaygroundEndpoints[selectedIndex];

  const handleExecute = (index) => {
    setLoading(true);
    setSelectedIndex(index);
    // Simulate API network latency
    const randomLatency = Math.floor(Math.random() * 25) + 15;
    setTimeout(() => {
      setActiveResponse(apiPlaygroundEndpoints[index].response);
      setLatency(randomLatency);
      setLoading(false);
    }, 280);
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(activeResponse, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="api-playground" className="section" style={{ backgroundColor: "rgba(9, 13, 22, 0.6)" }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Terminal size={14} />
            <span>Interactive Backend Simulator</span>
          </div>
          <h2 className="section-title">Live API Playground</h2>
          <p className="section-subtitle">
            Experience my backend developer profile by executing simulated RESTful API calls against mock server endpoints.
          </p>
        </div>

        <div
          className="glass-card"
          style={{
            borderRadius: "var(--radius-xl)",
            border: "1px solid rgba(16, 185, 129, 0.25)",
            overflow: "hidden",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7)",
            backgroundColor: "#070b12",
          }}
        >
          {/* Top Control Bar */}
          <div
            style={{
              padding: "1rem 1.5rem",
              background: "rgba(255, 255, 255, 0.03)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            {/* Endpoint Selector Tabs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {apiPlaygroundEndpoints.map((ep, idx) => (
                <button
                  key={idx}
                  onClick={() => handleExecute(idx)}
                  className="btn btn-sm"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.785rem",
                    padding: "0.4rem 0.8rem",
                    background: selectedIndex === idx ? "rgba(16, 185, 129, 0.2)" : "rgba(255, 255, 255, 0.03)",
                    border: selectedIndex === idx ? "1px solid var(--accent-emerald)" : "1px solid rgba(255, 255, 255, 0.08)",
                    color: selectedIndex === idx ? "var(--text-primary)" : "var(--text-secondary)",
                    cursor: "pointer",
                    borderRadius: "6px",
                  }}
                >
                  <span style={{ color: "#34d399", fontWeight: 700 }}>GET</span>
                  <span>{ep.endpoint}</span>
                </button>
              ))}
            </div>

            {/* Execute Button */}
            <button
              onClick={() => handleExecute(selectedIndex)}
              disabled={loading}
              className="btn btn-primary btn-sm"
              style={{ minWidth: "120px" }}
            >
              {loading ? (
                <>
                  <RefreshCw size={14} className="spin-icon" />
                  <span>Fetching...</span>
                </>
              ) : (
                <>
                  <Play size={14} />
                  <span>Send Request</span>
                </>
              )}
            </button>
          </div>

          {/* Request Header Bar */}
          <div
            style={{
              padding: "0.75rem 1.5rem",
              background: "rgba(0, 0, 0, 0.3)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.75rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.8rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <span style={{ padding: "0.2rem 0.5rem", borderRadius: "4px", background: "rgba(16, 185, 129, 0.15)", color: "var(--accent-emerald)", fontWeight: 700 }}>
                {currentEndpoint.method}
              </span>
              <span style={{ color: "var(--text-primary)" }}>
                https://api.abdulwahab.dev{currentEndpoint.endpoint}
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", color: "var(--text-muted)", fontSize: "0.775rem" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "var(--accent-emerald)" }}>
                <CheckCircle size={13} />
                <span>200 OK</span>
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                <Clock size={13} />
                <span>{latency}ms</span>
              </span>
              <button
                onClick={handleCopyJson}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.3rem",
                  background: "none",
                  border: "none",
                  color: copied ? "var(--accent-emerald)" : "var(--text-secondary)",
                  cursor: "pointer",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.775rem",
                }}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? "Copied JSON" : "Copy JSON"}</span>
              </button>
            </div>
          </div>

          {/* JSON Body Display */}
          <div style={{ padding: "1.5rem", overflowX: "auto" }}>
            <pre
              style={{
                margin: 0,
                fontFamily: "var(--font-mono)",
                fontSize: "0.875rem",
                lineHeight: "1.65",
                color: "#cbd5e1",
              }}
            >
              <code>{JSON.stringify(activeResponse, null, 2)}</code>
            </pre>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin-icon {
          animation: spin 0.8s linear infinite;
        }
      `}</style>
    </section>
  );
}
