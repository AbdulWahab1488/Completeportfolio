import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Copy, Check } from "lucide-react";
import Card from "./Card";
import { portfolioData } from "../data/portfolioData";
import confetti from "canvas-confetti";

export function ContactCard() {
  const { personal } = portfolioData;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    // Simulate sending message with confetti
    setTimeout(() => {
      setStatus("success");
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
          colors: ["#FF014F", "#ffffff", "#10b981", "#06b6d4"],
        });
      } catch {
        // ignore if confetti fails
      }

      setTimeout(() => {
        setStatus("idle");
        setFormData({ name: "", email: "", subject: "", message: "" });
      }, 4000);
    }, 1000);
  };

  return (
    <Card
      id="contact"
      title="Get in Touch"
      subtitle="Contact Me"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info & Channels */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-slate-300 leading-relaxed text-base">
            I am actively seeking <span className="text-white font-semibold">Web Development Internship</span> opportunities. Feel free to reach out via email, phone, WhatsApp, or through the contact form.
          </p>

          <div className="space-y-3">
            {/* Email Pill */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-800/40 border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-500 font-mono">Email</div>
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-sm font-mono text-slate-200 hover:text-accent transition-colors"
                  >
                    {personal.email}
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                title="Copy Email"
              >
                {copiedEmail ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Phone Pill */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-800/40 border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-500 font-mono">Phone / WhatsApp</div>
                  <a
                    href={`tel:${personal.phone}`}
                    className="text-sm font-mono text-slate-200 hover:text-accent transition-colors"
                  >
                    {personal.phoneDisplay}
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyPhone}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                title="Copy Phone"
              >
                {copiedPhone ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Location Pill */}
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/40 border border-slate-800">
              <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <MapPin size={18} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-slate-500 font-mono">Location</div>
                <div className="text-sm font-mono text-slate-200">{personal.location}</div>
              </div>
            </div>

            {/* WhatsApp Quick Trigger */}
            {personal.whatsappLink && (
              <a
                href={personal.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-accent/10 hover:bg-accent/20 border border-accent/30 text-accent font-mono text-sm font-bold flex items-center justify-center gap-2 transition-all"
              >
                <MessageSquare size={18} />
                <span>Start WhatsApp Conversation</span>
              </a>
            )}
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-slate-800/30 p-6 md:p-8 rounded-2xl border border-slate-800">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all placeholder:text-slate-600 font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all placeholder:text-slate-600 font-sans"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Subject
              </label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Internship opportunity / Project inquiry"
                className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all placeholder:text-slate-600 font-sans"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Message
              </label>
              <textarea
                required
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Write your message here..."
                className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all placeholder:text-slate-600 resize-none font-sans"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending" || status === "success"}
              className={`w-full py-3.5 px-6 rounded-xl font-bold font-mono text-sm tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer
                ${
                  status === "success"
                    ? "bg-emerald-600 text-white shadow-[0_0_25px_rgba(16,185,129,0.3)]"
                    : "bg-accent hover:bg-accent-hover text-white shadow-[0_0_25px_rgba(255,1,79,0.35)]"
                }
                ${status === "sending" ? "opacity-75 cursor-wait" : ""}
              `}
            >
              {status === "idle" && (
                <>
                  <span>Send Message</span>
                  <Send size={16} />
                </>
              )}
              {status === "sending" && (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Sending Message...</span>
                </>
              )}
              {status === "success" && (
                <>
                  <Check size={18} />
                  <span>Message Sent Successfully!</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </Card>
  );
}

export default ContactCard;
