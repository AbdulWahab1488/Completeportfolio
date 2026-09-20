import React, { useState } from "react";
import { Mail, Phone, MessageSquare, Copy, Check } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export function Header() {
  const { personal } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <header className="mb-12 border-b border-white/5 pb-8">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
        <div>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-2 uppercase font-mono">
            {personal.firstName} <span className="text-accent">{personal.lastName}</span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg font-mono flex items-center flex-wrap gap-2">
            <span>{personal.subRole || personal.role}</span>
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse ml-1"></span>
            <span className="text-slate-500 text-xs uppercase tracking-widest hidden sm:inline">
              {personal.availability}
            </span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4 items-start sm:items-center">
          <button
            onClick={handleCopyEmail}
            title="Click to copy email"
            className="text-slate-300 hover:text-white flex items-center gap-2 text-sm font-mono bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/5 transition-colors cursor-pointer"
          >
            <Mail size={16} className="text-accent" />
            <span>{personal.email}</span>
            {copiedEmail ? (
              <Check size={14} className="text-emerald-400" />
            ) : (
              <Copy size={13} className="text-slate-500" />
            )}
          </button>

          <button
            onClick={handleCopyPhone}
            title="Click to copy phone number"
            className="text-slate-300 hover:text-white flex items-center gap-2 text-sm font-mono bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/5 transition-colors cursor-pointer"
          >
            <Phone size={16} className="text-accent" />
            <span>{personal.phoneDisplay}</span>
            {copiedPhone ? (
              <Check size={14} className="text-emerald-400" />
            ) : (
              <Copy size={13} className="text-slate-500" />
            )}
          </button>

          {personal.whatsappLink && (
            <a
              href={personal.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-white flex items-center gap-2 text-sm font-mono bg-accent/10 hover:bg-accent/20 px-4 py-2 rounded-full border border-accent/30 transition-colors"
            >
              <MessageSquare size={16} />
              <span>WhatsApp</span>
            </a>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
