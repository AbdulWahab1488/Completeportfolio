import React from "react";
import Card from "./Card";
import { portfolioData } from "../data/portfolioData";
import { Briefcase, GraduationCap } from "lucide-react";

export function ExperienceSection() {
  const { experience = [], education = [] } = portfolioData;

  return (
    <div className="space-y-8">
      {/* Experience Items */}
      {experience.map((exp) => (
        <Card
          key={exp.id}
          id={exp.id}
          title={exp.title}
          subtitle={exp.subtitle || `${exp.company} | ${exp.period}`}
          headerActions={
            <div className="p-2 rounded-xl bg-accent/10 border border-accent/20 text-accent">
              <Briefcase size={20} />
            </div>
          }
        >
          <ul className="space-y-2.5 text-slate-300 text-sm list-disc pl-5 marker:text-slate-600 leading-relaxed">
            {exp.highlights.map((highlight, idx) => (
              <li key={idx}>
                {highlight}
              </li>
            ))}
          </ul>
        </Card>
      ))}

      {/* Education Item */}
      {education.map((edu) => (
        <Card
          key={edu.id}
          id={edu.id}
          title={edu.degree}
          subtitle={edu.subtitle || `${edu.institution} | ${edu.period}`}
          headerActions={
            <div className="p-2 rounded-xl bg-accent/10 border border-accent/20 text-accent">
              <GraduationCap size={20} />
            </div>
          }
        >
          <div className="space-y-4">
            <p className="text-slate-300 text-sm leading-relaxed">
              {edu.description}
            </p>
            {edu.highlights && (
              <ul className="space-y-2 text-slate-300 text-sm list-disc pl-5 marker:text-slate-600">
                {edu.highlights.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}

export default ExperienceSection;
