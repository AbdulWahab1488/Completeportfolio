import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Header from "./components/Header";
import ProfileOverview from "./components/ProfileOverview";
import ProjectsSection from "./components/ProjectsSection";
import ProjectModal from "./components/ProjectModal";
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import ContactCard from "./components/ContactCard";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen bg-slate-950 p-3 sm:p-6 md:p-8 flex items-center justify-center font-sans overflow-y-auto relative py-12 md:py-20">
      {/* Ambient Top Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black opacity-90 pointer-events-none" />

      {/* Main Centered Container */}
      <div className="w-full px-2 sm:px-4 md:w-[85%] lg:w-[80%] max-w-[1500px] z-10 space-y-8">
        {/* Top Header */}
        <Header />

        {/* Modular Cards */}
        <div className="space-y-8">
          <ProfileOverview />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <SkillsSection />
          <ExperienceSection />
          <ContactCard />
        </div>

        {/* Footer */}
        <footer className="text-center text-slate-500 text-sm pt-8 border-t border-white/5 font-mono">
          <p>© {new Date().getFullYear()} Abdul Wahab. Built with React & Tailwind CSS.</p>
        </footer>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
