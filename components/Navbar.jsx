"use client";
import React, { useState, useEffect } from "react";

export default function Navbar({ openSavedDrawer, savedCount }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Navbar height offset
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "glass-panel py-3" : "py-6 bg-transparent"
      }`}
      style={{
        borderBottom: scrolled ? "1px solid var(--glass-border)" : "1px solid transparent",
        transition: "var(--transition-smooth)"
      }}
    >
      <div className="container-custom" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: scrolled ? "0 2rem" : "0 2rem" }}>
        
        {/* Brand Logo */}
        <a href="#" onClick={(e) => handleNavClick(e, "hero")} style={{ display: "flex", flexDirection: "column", textDecoration: "none" }}>
          <span style={{ fontSize: "1.4rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--text-primary)" }}>
            SHIVSHANKAR
          </span>
          <span style={{ fontSize: "0.7rem", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.38em", color: "var(--gold-primary)", marginTop: "-2px" }}>
            PROPERTIES
          </span>
        </a>

        {/* Desktop Nav Items */}
        <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }} className="desktop-menu">
          <a href="#collection" onClick={(e) => handleNavClick(e, "collection")} className="nav-link">Portfolio</a>
          <a href="#about" onClick={(e) => handleNavClick(e, "about")} className="nav-link">Heritage</a>
          <a href="#calculators" onClick={(e) => handleNavClick(e, "calculators")} className="nav-link">HNI Suite</a>
          <a href="#concierge" onClick={(e) => handleNavClick(e, "concierge")} className="nav-link">VIP Services</a>
          
          {/* Saved Listings Indicator */}
          <button
            onClick={openSavedDrawer}
            style={{
              background: "transparent",
              border: "1px solid var(--gold-primary)",
              color: "var(--text-primary)",
              padding: "0.5rem 1.2rem",
              fontSize: "0.85rem",
              fontFamily: "var(--font-serif)",
              letterSpacing: "0.08em",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              transition: "var(--transition-smooth)"
            }}
            className="btn-shortlist"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill={savedCount > 0 ? "var(--gold-primary)" : "none"} stroke="var(--gold-primary)" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            SHORTLIST
            {savedCount > 0 && (
              <span style={{
                background: "var(--gold-primary)",
                color: "var(--bg-obsidian)",
                borderRadius: "50%",
                padding: "1px 6px",
                fontSize: "0.7rem",
                fontWeight: "700",
                marginLeft: "2px"
              }}>
                {savedCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--text-primary)",
            cursor: "pointer",
            display: "none"
          }}
          className="mobile-hamburger-btn"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div
          className="glass-panel"
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            width: "100%",
            padding: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            borderBottom: "1px solid var(--gold-primary)",
            boxShadow: "0 10px 20px rgba(0,0,0,0.5)",
            zIndex: 49
          }}
        >
          <a href="#collection" onClick={(e) => handleNavClick(e, "collection")} className="nav-link-mobile">Portfolio</a>
          <a href="#about" onClick={(e) => handleNavClick(e, "about")} className="nav-link-mobile">Heritage</a>
          <a href="#calculators" onClick={(e) => handleNavClick(e, "calculators")} className="nav-link-mobile">HNI Suite</a>
          <a href="#concierge" onClick={(e) => handleNavClick(e, "concierge")} className="nav-link-mobile">VIP Services</a>
          
          <button
            onClick={() => {
              openSavedDrawer();
              setMobileMenuOpen(false);
            }}
            style={{
              background: "var(--gold-glow)",
              border: "1px solid var(--gold-primary)",
              color: "var(--gold-primary)",
              padding: "0.8rem",
              fontFamily: "var(--font-serif)",
              textAlign: "center",
              cursor: "pointer"
            }}
          >
            SAVED SHORTLIST ({savedCount})
          </button>
        </div>
      )}

      {/* Embedded CSS rules for Navbar elements inside JS to avoid breaking design rules */}
      <style jsx global>{`
        .nav-link {
          font-family: var(--font-serif);
          font-size: 0.9rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition: var(--transition-smooth);
          color: var(--text-muted);
          position: relative;
          padding: 0.2rem 0;
        }
        .nav-link:hover {
          color: var(--text-primary);
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background-color: var(--gold-primary);
          transition: var(--transition-smooth);
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .btn-shortlist:hover {
          background: var(--gold-primary) !important;
          color: var(--bg-obsidian) !important;
          box-shadow: 0 4px 10px rgba(212,175,55,0.3);
        }
        .nav-link-mobile {
          font-family: var(--font-serif);
          font-size: 1.1rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-primary);
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        @media (max-width: 1023px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-hamburger-btn {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
}
