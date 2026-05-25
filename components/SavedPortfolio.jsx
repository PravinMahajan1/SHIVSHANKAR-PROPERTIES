"use client";
import React from "react";

export default function SavedPortfolio({ isOpen, onClose, savedProperties, onRemoveProperty, onViewProperty, onBookAll }) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: "100%",
        maxWidth: "420px",
        height: "100vh",
        backgroundColor: "rgba(9, 10, 12, 0.95)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderLeft: "1px solid var(--gold-primary)",
        zIndex: 999,
        display: "flex",
        flexDirection: "column",
        animation: "slideIn 0.3s ease-out"
      }}
      className="portfolio-drawer"
    >
      
      {/* Drawer Header */}
      <div style={{
        padding: "2rem 1.5rem",
        borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div>
          <span style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-primary)", letterSpacing: "0.1em" }}>
            YOUR SELECTION
          </span>
          <h3 style={{ fontSize: "1.3rem", marginTop: "0.2rem" }}>SHORTLISTED PORTFOLIO</h3>
        </div>
        <button
          onClick={onClose}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--text-primary)",
            cursor: "pointer",
            width: "30px",
            height: "30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
          className="drawer-close"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Drawer Body (Listings) */}
      <div style={{ flexGrow: 1, overflowY: "auto", padding: "1.5rem" }} className="drawer-body">
        {savedProperties.length === 0 ? (
          <div style={{
            height: "60%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "2rem"
          }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--gold-muted)" strokeWidth="1.5" style={{ marginBottom: "1rem" }}>
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <h4 style={{ fontFamily: "var(--font-serif)", color: "var(--gold-primary)", marginBottom: "0.5rem" }}>PORTFOLIO EMPTY</h4>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
              As you browse, shortlist properties to compile your exclusive catalog.
            </p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {savedProperties.map((prop) => (
              <div
                key={prop.id}
                style={{
                  display: "flex",
                  gap: "1rem",
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  padding: "0.8rem",
                  position: "relative"
                }}
                className="shortlist-item"
              >
                {/* Thumb */}
                <div style={{ width: "90px", height: "70px", flexShrink: 0, overflow: "hidden" }}>
                  <img src={prop.image} alt={prop.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                
                {/* Detail */}
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flexGrow: 1 }}>
                  <div style={{ paddingRight: "1.5rem" }}>
                    <h4
                      onClick={() => onViewProperty(prop)}
                      style={{ fontSize: "0.95rem", cursor: "pointer", fontFamily: "var(--font-serif)" }}
                      className="item-name"
                    >
                      {prop.name}
                    </h4>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                      {prop.city}, {prop.state}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.95rem", fontWeight: "600", color: "var(--gold-primary)", fontFamily: "var(--font-serif)" }}>
                      {prop.priceStr}
                    </span>
                    
                    {/* Specs snippet */}
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                      {prop.bhk} BHK | {prop.area}
                    </span>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => onRemoveProperty(prop.id)}
                  style={{
                    position: "absolute",
                    top: "0.5rem",
                    right: "0.5rem",
                    background: "transparent",
                    border: "none",
                    color: "rgba(255,255,255,0.3)",
                    cursor: "pointer"
                  }}
                  className="btn-remove"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Drawer Footer Actions */}
      {savedProperties.length > 0 && (
        <div style={{
          padding: "1.5rem",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)",
          display: "flex",
          flexDirection: "column",
          gap: "1rem"
        }}>
          <button
            onClick={() => {
              const names = savedProperties.map((p) => p.name).join(", ");
              onBookAll(names);
            }}
            className="btn-gold"
            style={{ width: "100%", justifyContent: "center" }}
          >
            REQUEST VIP TOUR FOR PORTFOLIO
          </button>
          
          <button
            onClick={() => {
              alert("Generating high-resolution private catalog PDF. The download file is prepared. Please review your email for secure download access.");
            }}
            className="btn-outline"
            style={{ width: "100%", justifyContent: "center" }}
          >
            DOWNLOAD BROCHURE KIT
          </button>
        </div>
      )}

      {/* CSS SlideIn animation */}
      <style jsx global>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .item-name:hover {
          color: var(--gold-primary);
        }
        .btn-remove:hover {
          color: #ef4444 !important;
        }
        .shortlist-item {
          transition: var(--transition-smooth);
        }
        .shortlist-item:hover {
          border-color: rgba(212, 175, 55, 0.2) !important;
          box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }
      `}</style>
    </div>
  );
}
