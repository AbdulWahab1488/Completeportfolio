import React from "react";
import { MapPin, Download, MessageSquare, GraduationCap, Languages } from "lucide-react";
import Card from "./Card";
import { portfolioData } from "../data/portfolioData";
import profileImg from "../assets/profile.jpg";

function GithubIcon({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function ProfileOverview() {
  const { personal } = portfolioData;

  const headerActions = (
    <>
      <a
        href={personal.github}
        target="_blank"
        rel="noopener noreferrer"
        className="text-slate-400 hover:text-white hover:bg-slate-800/60 p-2.5 rounded-xl transition-all flex items-center gap-2 text-sm font-mono border border-slate-700/50"
      >
        <GithubIcon size={18} />
        <span className="hidden sm:inline">GitHub</span>
      </a>

      {personal.whatsappLink && (
        <a
          href={personal.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-400 hover:text-white hover:bg-slate-800/60 p-2.5 rounded-xl transition-all flex items-center gap-2 text-sm font-mono border border-slate-700/50"
        >
          <MessageSquare size={18} />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      )}

      <a
        href={personal.resumeUrl}
        download="Abdul_Wahab_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-accent/15 hover:bg-accent/25 text-accent border border-accent/30 hover:border-accent/50 px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 text-sm font-bold font-mono shadow-[0_0_20px_rgba(255,1,79,0.2)]"
      >
        <Download size={18} />
        <span>Download CV</span>
      </a>
    </>
  );

  return (
    <Card
      id="profile"
      title="Profile Overview"
      subtitle="Summary"
      headerActions={headerActions}
    >
      <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
        {/* Profile Picture */}
        <div className="flex-shrink-0 relative group/avatar mx-auto lg:mx-0">
          <div className="absolute -inset-1 bg-gradient-to-r from-accent to-pink-600 rounded-3xl blur-md opacity-40 group-hover/avatar:opacity-80 transition duration-500"></div>
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden border-2 border-white/10 bg-slate-800">
            <img
              src={profileImg}
              alt={personal.name}
              className="w-full h-full object-cover object-top filter brightness-95 contrast-105 group-hover/avatar:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Bio & Details */}
        <div className="space-y-4 flex-1">
          <div className="flex flex-wrap items-center gap-4 text-sm font-mono text-slate-300">
            <span className="flex items-center gap-1.5 text-accent bg-accent/10 border border-accent/20 px-3 py-1 rounded-full">
              <MapPin size={15} />
              {personal.location}
            </span>
            <span className="flex items-center gap-1.5 text-slate-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              <GraduationCap size={15} className="text-accent" />
              IIUI (2022 - 2026)
            </span>
            <span className="flex items-center gap-1.5 text-slate-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              <Languages size={15} className="text-accent" />
              English & Urdu (Fluent)
            </span>
          </div>

          <p className="text-slate-300 leading-relaxed text-base md:text-lg">
            {personal.tagline}
          </p>

          <p className="text-slate-400 leading-relaxed text-sm md:text-base">
            {personal.bio.join(" ")}
          </p>

          {/* Core Tech Stack Badges */}
          <div className="pt-2">
            <div className="text-xs uppercase tracking-wider text-slate-500 font-mono mb-2">
              Primary Competencies
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono border border-emerald-500/20">
                Node.js
              </span>
              <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-mono border border-cyan-500/20">
                Express.js
              </span>
              <span className="px-3 py-1 rounded-full bg-pink-500/10 text-pink-400 text-xs font-mono border border-pink-500/20">
                REST APIs
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono border border-emerald-500/20">
                MongoDB
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-mono border border-amber-500/20">
                JavaScript (ES6+)
              </span>
              <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 text-xs font-mono border border-orange-500/20">
                Postman
              </span>
              <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono border border-blue-500/20">
                Git & GitHub
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default ProfileOverview;
