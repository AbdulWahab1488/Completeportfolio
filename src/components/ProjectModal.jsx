import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { X, CheckCircle2, Server } from "lucide-react";

export function ProjectModal({ project, onClose }) {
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
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 cursor-pointer"
      />

      {/* Modal Content */}
      <motion.div
        layoutId={`project-card-${project.id}`}
        className="fixed inset-0 m-auto w-[92%] max-w-2xl h-fit max-h-[88vh] bg-slate-900 border border-slate-700 rounded-3xl z-50 overflow-hidden shadow-2xl flex flex-col"
        animate={{
          boxShadow: [
            "0 25px 50px -12px rgba(0, 0, 0, 0.6)",
            "0 25px 60px -12px rgba(255, 1, 79, 0.25)",
            "0 25px 50px -12px rgba(0, 0, 0, 0.6)",
          ],
        }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{
          default: { type: "spring", stiffness: 260, damping: 26 },
          boxShadow: {
            repeat: Infinity,
            duration: 3.5,
            ease: "easeInOut",
          },
        }}
      >
        {/* Top Header Bar */}
        <div className="p-6 md:p-8 pb-4 border-b border-white/5 relative bg-slate-900/90 flex justify-between items-start">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent bg-accent/10 border border-accent/20 px-3 py-1 rounded-full">
              {project.category}
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-white mt-3 font-sans">
              {project.title}
            </h3>
            <p className="text-accent font-mono text-sm mt-1">{project.tech}</p>
          </div>
          <button
            onClick={onClose}
            className="bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white p-2 rounded-full transition-colors border border-white/10 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-slate-400 font-mono mb-2">
              Overview
            </h4>
            <p className="text-slate-300 leading-relaxed text-base">
              {project.fullDescription}
            </p>
          </div>

          {/* Key Implementations */}
          {project.features && (
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono mb-3 flex items-center gap-2">
                <CheckCircle2 size={16} className="text-accent" />
                Key Engineering Highlights
              </h4>
              <ul className="space-y-2 text-slate-300 text-sm list-disc pl-5 marker:text-accent">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Mock Endpoints Architecture */}
          {project.mockEndpoints && (
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono mb-3 flex items-center gap-2">
                <Server size={16} className="text-accent" />
                API Endpoints Architecture
              </h4>
              <div className="space-y-2 bg-slate-950/80 p-3.5 rounded-xl border border-white/5 font-mono text-xs">
                {project.mockEndpoints.map((ep, idx) => (
                  <div
                    key={idx}
                    className="flex flex-wrap items-center justify-between gap-2 py-1.5 border-b border-white/5 last:border-0"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          ep.method === "POST"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : ep.method === "GET"
                            ? "bg-cyan-500/20 text-cyan-400"
                            : ep.method === "DELETE"
                            ? "bg-red-500/20 text-red-400"
                            : "bg-amber-500/20 text-amber-400"
                        }`}
                      >
                        {ep.method}
                      </span>
                      <span className="text-slate-200">{ep.path}</span>
                    </div>
                    <span className="text-slate-400 text-[11px] font-sans">
                      {ep.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Tags */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-slate-400 font-mono mb-2">
              Technologies
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags?.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-xs font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}

export default ProjectModal;
