import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Card from "./Card";
import { portfolioData } from "../data/portfolioData";

export function ProjectsSection({ onSelectProject }) {
  const { projects = [] } = portfolioData;

  return (
    <Card
      id="projects"
      title="Selected Professional Projects"
      subtitle="Key Deliverables"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            layoutId={`project-card-${project.id}`}
            onClick={() => onSelectProject(project)}
            className="bg-slate-800/40 hover:bg-slate-800/70 p-6 rounded-2xl border border-slate-700/60 hover:border-accent/40 cursor-pointer transition-all duration-300 group/project flex flex-col justify-between"
            whileHover={{ scale: 1.015 }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-accent bg-accent/10 border border-accent/20 px-2.5 py-0.5 rounded-full">
                  {project.category}
                </span>
                <span className="text-slate-400 group-hover/project:text-accent transition-colors flex items-center gap-1 text-xs font-mono">
                  Inspect <ArrowUpRight size={14} />
                </span>
              </div>

              <h4 className="text-xl font-bold text-white group-hover/project:text-accent transition-colors font-sans mb-1">
                {project.title}
              </h4>
              <p className="text-accent font-mono text-xs mb-3">{project.tech}</p>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {project.description}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                {project.tags?.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}

export default ProjectsSection;
