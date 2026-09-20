import React from "react";
import Card from "./Card";
import { portfolioData } from "../data/portfolioData";

export function SkillsSection() {
  const { skills = [] } = portfolioData;

  return (
    <Card
      id="skills"
      title="Technical Skills"
      subtitle="Expertise"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((cat, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-slate-800/30 border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <h4 className="text-white font-bold mb-3 font-sans text-lg flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
              {cat.category}
            </h4>
            <ul className="space-y-2 text-slate-300 text-sm font-mono">
              {cat.items.map((item, itemIdx) => (
                <li key={itemIdx} className="flex items-center gap-2">
                  <span className="text-accent font-bold">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default SkillsSection;
