import React, { useState, useEffect } from "react";
import { Terminal, Menu, X, ArrowUpRight, FileText } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { personal } = portfolioData;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        backgroundColor: isScrolled ? "rgba(9, 13, 22, 0.9)" : "transparent",
        backdropFilter: isScrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: isScrolled ? "blur(16px)" : "none",
        borderBottom: isScrolled ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid transparent",
        padding: isScrolled ? "0.75rem 0" : "1.2rem 0",
      }}
    >
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <a
          href="#hero"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.6rem",
            textDecoration: "none",
            color: "var(--text-primary)",
          }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 16px rgba(16, 185, 129, 0.3)",
              color: "#090d16",
            }}
          >
            <Terminal size={20} strokeWidth={2.5} />
          </div>
          <div>
            <span style={{ fontWeight: 800, fontSize: "1.125rem", letterSpacing: "-0.03em" }}>
              Abdul<span style={{ color: "var(--accent-emerald)" }}>Wahab</span>
            </span>
            <span
              style={{
                display: "block",
                fontSize: "0.6875rem",
                color: "var(--text-muted)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                fontFamily: "var(--font-mono)",
                lineHeight: 1,
              }}
            >
              Web Developer
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav style={{ display: "none" }} className="desktop-nav">
          <ul
            style={{
              display: "flex",
              alignItems: "center",
              gap: "2rem",
              listStyle: "none",
            }}
          >
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  style={{
                    fontSize: "0.925rem",
                    fontWeight: 500,
                    color: activeSection === link.href.slice(1) ? "var(--accent-emerald)" : "var(--text-secondary)",
                    transition: "color 0.2s ease",
                    padding: "0.4rem 0",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color =
                      activeSection === link.href.slice(1) ? "var(--accent-emerald)" : "var(--text-secondary)")
                  }
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right CTA Desktop */}
        <div style={{ display: "none", alignItems: "center", gap: "0.75rem" }} className="desktop-cta">
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <FileText size={14} color="var(--accent-emerald)" />
            <span>Resume</span>
          </a>
          <a
            href="https://wa.me/923068131940"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="mobile-toggle"
          aria-label="Toggle Menu"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "8px",
            color: "var(--text-primary)",
            padding: "0.5rem",
            cursor: "pointer",
          }}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            backgroundColor: "rgba(9, 13, 22, 0.98)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderBottom: "1px solid var(--border-subtle)",
            padding: "1.5rem",
            boxShadow: "0 20px 25px rgba(0,0,0,0.5)",
          }}
        >
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "1rem" }}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
                  style={{
                    display: "block",
                    padding: "0.6rem 0",
                    fontSize: "1.05rem",
                    fontWeight: 600,
                    color: activeSection === link.href.slice(1) ? "var(--accent-emerald)" : "var(--text-primary)",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
                  }}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li style={{ paddingTop: "0.5rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ width: "100%", textAlign: "center", justifyContent: "center" }}
                onClick={handleNavClick}
              >
                <FileText size={16} color="var(--accent-emerald)" />
                <span>View / Download CV</span>
              </a>
              <a
                href="https://wa.me/923068131940"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ width: "100%", textAlign: "center", justifyContent: "center" }}
                onClick={handleNavClick}
              >
                <span>WhatsApp Connect</span>
                <ArrowUpRight size={16} />
              </a>
            </li>
          </ul>
        </div>
      )}

      {/* Responsive styles */}
      <style>{`
        @media (min-width: 880px) {
          .desktop-nav { display: block !important; }
          .desktop-cta { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </header>
  );
}
