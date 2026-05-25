"use client";
import React, { useState } from "react";

export default function PropertyModal({ property, onClose, onToggleSave, isSaved, onBookConsultation }) {
  const [activeImage, setActiveImage] = useState(property.image);
  const [activeTab, setActiveTab] = useState("overview"); // overview, floorplan, vrwalk

  if (!property) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(9, 10, 12, 0.9)",
        backdropFilter: "blur(15px)",
        WebkitBackdropFilter: "blur(15px)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem"
      }}
      className="modal-backdrop"
      onClick={onClose}
    >
      <div
        className="glass-panel"
        style={{
          width: "100%",
          maxWidth: "1100px",
          maxHeight: "85vh",
          overflowY: "auto",
          border: "1px solid var(--gold-primary)",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          animation: "fadeInUp 0.5s ease-out"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "1.5rem",
            right: "1.5rem",
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            color: "var(--text-primary)",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            transition: "var(--transition-smooth)"
          }}
          className="modal-close-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Modal Layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr" }} className="modal-grid">
          
          {/* Left Column: Media & Tabs */}
          <div style={{ padding: "2rem", borderRight: "1px solid rgba(255, 255, 255, 0.05)" }}>
            
            {/* Tabs Selector */}
            <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "0.5rem" }}>
              <button
                onClick={() => setActiveTab("overview")}
                style={{
                  background: "transparent",
                  border: "none",
                  color: activeTab === "overview" ? "var(--gold-primary)" : "var(--text-muted)",
                  fontFamily: "var(--font-serif)",
                  fontSize: "0.95rem",
                  paddingBottom: "0.5rem",
                  cursor: "pointer",
                  borderBottom: activeTab === "overview" ? "2px solid var(--gold-primary)" : "none",
                  transition: "var(--transition-smooth)"
                }}
              >
                GALLERY
              </button>
              <button
                onClick={() => setActiveTab("floorplan")}
                style={{
                  background: "transparent",
                  border: "none",
                  color: activeTab === "floorplan" ? "var(--gold-primary)" : "var(--text-muted)",
                  fontFamily: "var(--font-serif)",
                  fontSize: "0.95rem",
                  paddingBottom: "0.5rem",
                  cursor: "pointer",
                  borderBottom: activeTab === "floorplan" ? "2px solid var(--gold-primary)" : "none",
                  transition: "var(--transition-smooth)"
                }}
              >
                FLOOR PLAN
              </button>
              <button
                onClick={() => setActiveTab("vrwalk")}
                style={{
                  background: "transparent",
                  border: "none",
                  color: activeTab === "vrwalk" ? "var(--gold-primary)" : "var(--text-muted)",
                  fontFamily: "var(--font-serif)",
                  fontSize: "0.95rem",
                  paddingBottom: "0.5rem",
                  cursor: "pointer",
                  borderBottom: activeTab === "vrwalk" ? "2px solid var(--gold-primary)" : "none",
                  transition: "var(--transition-smooth)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.3rem"
                }}
              >
                <span className="live-dot" />
                3D VR WALK
              </button>
            </div>

            {/* Gallery Content */}
            {activeTab === "overview" && (
              <div>
                <div style={{ height: "380px", overflow: "hidden", marginBottom: "1rem", border: "1px solid rgba(255, 255, 255, 0.05)" }}>
                  <img src={activeImage} alt={property.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                {/* Thumbnails */}
                <div style={{ display: "flex", gap: "1rem", overflowX: "auto" }}>
                  {[property.image, ...property.gallery].map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(img)}
                      style={{
                        width: "80px",
                        height: "60px",
                        flexShrink: 0,
                        border: activeImage === img ? "2px solid var(--gold-primary)" : "1px solid rgba(255,255,255,0.1)",
                        padding: 0,
                        cursor: "pointer",
                        overflow: "hidden"
                      }}
                    >
                      <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Floor Plan Content */}
            {activeTab === "floorplan" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", height: "450px", justifyContent: "center" }}>
                <div style={{
                  border: "1px dashed var(--gold-primary)",
                  padding: "2rem",
                  textAlign: "center",
                  background: "rgba(255,255,255,0.01)"
                }}>
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--gold-muted)" strokeWidth="1" style={{ marginBottom: "1rem" }}>
                    <path d="M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18" />
                  </svg>
                  <h4 style={{ fontFamily: "var(--font-serif)", color: "var(--gold-primary)", marginBottom: "0.5rem" }}>
                    ARCHITECTURAL LAYOUT OUTLINE
                  </h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", maxWidth: "450px", margin: "0 auto 1.5rem" }}>
                    {property.floorPlan}
                  </p>
                  <div style={{ display: "inline-block", padding: "0.5rem 1.5rem", border: "1px solid rgba(255,255,255,0.1)", fontSize: "0.8rem", color: "var(--text-primary)" }}>
                    Scale: 1:150 | High-Res PDF available in VIP Pack
                  </div>
                </div>
              </div>
            )}

            {/* VR Walkthrough Content */}
            {activeTab === "vrwalk" && (
              <div style={{ height: "450px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", border: "1px solid rgba(255, 255, 255, 0.05)", background: "#060709", position: "relative", overflow: "hidden" }}>
                
                {/* Visual grid effect for VR */}
                <div className="vr-grid-lines" />

                <div style={{ zIndex: 2, textAlign: "center", padding: "2rem" }}>
                  <div className="vr-scanner-ring" style={{ width: "80px", height: "80px", border: "2px solid var(--gold-primary)", borderRadius: "50%", margin: "0 auto 1.5rem", display: "flex", alignItems: "center", justifyItems: "center", justifyContent: "center" }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5" className="vr-glasses-icon">
                      <path d="M12 12c-1 0-2 .5-2 1.5S10.5 15 12 15s2-.5 2-1.5-.5-1.5-2-1.5z" />
                      <path d="M22 10a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-4z" />
                    </svg>
                  </div>
                  <h4 style={{ fontFamily: "var(--font-serif)", color: "var(--gold-primary)", fontSize: "1.2rem", marginBottom: "0.5rem", letterSpacing: "0.1em" }}>
                    3D VIRTUAL WALKTHROUGH
                  </h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", maxWidth: "350px", margin: "0 auto 1.5rem" }}>
                    Immersive digital viewing module initialized. Suitable for VR headsets, iPads, and high-spec monitors.
                  </p>
                  
                  <button
                    onClick={() => {
                      alert("Simulating private secure VR lounge. Your personal concierge is dialing in to guide your walk...");
                    }}
                    style={{
                      background: "linear-gradient(135deg, var(--gold-dark) 0%, var(--gold-muted) 100%)",
                      border: "none",
                      color: "var(--bg-obsidian)",
                      padding: "0.8rem 2rem",
                      fontFamily: "var(--font-serif)",
                      fontSize: "0.85rem",
                      fontWeight: "600",
                      letterSpacing: "0.08em",
                      cursor: "pointer",
                      boxShadow: "0 0 20px rgba(212,175,55,0.4)"
                    }}
                    className="vr-button"
                  >
                    ENTER VIRTUAL TOUR
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Text & CTA */}
          <div style={{ padding: "2.5rem 2rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            
            {/* Header info */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                <span style={{ fontSize: "0.8rem", color: "var(--gold-primary)", textTransform: "uppercase", letterSpacing: "0.15em", fontFamily: "var(--font-serif)" }}>
                  {property.type} ESTATE
                </span>
                
                {/* Shortlist/Save */}
                <button
                  onClick={() => onToggleSave(property.id)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: isSaved ? "var(--gold-primary)" : "var(--text-muted)",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em"
                  }}
                  className="modal-save-btn"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill={isSaved ? "var(--gold-primary)" : "none"} stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  {isSaved ? "Shortlisted" : "Add to Shortlist"}
                </button>
              </div>

              <h2 style={{ fontSize: "2rem", lineHeight: "1.2", marginBottom: "1rem", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "1rem" }}>
                {property.name}
              </h2>

              <div style={{ display: "flex", alignItems: "baseline", gap: "1rem", marginBottom: "1.5rem" }}>
                <span style={{ fontSize: "2.2rem", fontWeight: "600", color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}>
                  {property.priceStr}
                </span>
                <span style={{ fontSize: "0.9rem", color: "var(--gold-muted)" }}>
                  (Est. Registration Fee & Taxes Additional)
                </span>
              </div>

              {/* Specifications pills */}
              <div style={{ display: "flex", gap: "1.5rem", marginBottom: "1.5rem" }}>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "0.7rem", textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.08em" }}>Bedrooms</span>
                  <span style={{ fontSize: "1.1rem", color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}>{property.bhk} BHK</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", borderLeft: "1px solid rgba(255,255,255,0.1)", paddingLeft: "1.5rem" }}>
                  <span style={{ fontSize: "0.7rem", textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.08em" }}>Built-up Area</span>
                  <span style={{ fontSize: "1.1rem", color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}>{property.area}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", borderLeft: "1px solid rgba(255,255,255,0.1)", paddingLeft: "1.5rem" }}>
                  <span style={{ fontSize: "0.7rem", textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.08em" }}>Region</span>
                  <span style={{ fontSize: "1.1rem", color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}>{property.state}</span>
                </div>
              </div>

              {/* Description */}
              <div style={{ marginBottom: "2rem" }}>
                <h4 style={{ fontFamily: "var(--font-serif)", color: "var(--gold-muted)", marginBottom: "0.5rem", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.15em" }}>
                  The Residence Story
                </h4>
                <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", leading: "1.7" }}>
                  {property.description}
                </p>
              </div>

              {/* Key Amenities */}
              <div>
                <h4 style={{ fontFamily: "var(--font-serif)", color: "var(--gold-muted)", marginBottom: "0.8rem", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.15em" }}>
                  Signature Features
                </h4>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                  {property.amenities.map((amenity, index) => (
                    <div key={index} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span style={{ fontSize: "0.85rem", color: "var(--text-primary)" }}>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1.8rem", marginTop: "2rem" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <button
                  onClick={() => {
                    onClose();
                    onBookConsultation(property.name);
                  }}
                  className="btn-gold"
                  style={{ width: "100%", justifyContent: "center", padding: "1rem" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  SCHEDULE PRIVATE VIEWING
                </button>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    Secure Encrypted Transaction
                  </span>
                  <a
                    href={`https://wa.me/919999999999?text=I%20am%20interested%20in%20a%20private%20showing%20for%20${encodeURIComponent(property.name)}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontSize: "0.8rem",
                      color: "#25D366",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.3rem",
                      textDecoration: "none",
                      fontWeight: "500"
                    }}
                    className="wa-link"
                  >
                    <span>Direct WhatsApp Concierge</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.324 5.328 0 11.859 0c3.161.001 6.132 1.233 8.368 3.472 2.235 2.24 3.461 5.218 3.46 8.382-.003 6.533-5.328 11.858-11.859 11.858-2.001-.002-3.968-.513-5.719-1.488L0 24zm6.59-4.817c1.6.952 3.172 1.455 4.7 1.456 5.385 0 9.762-4.382 9.766-9.77.001-2.61-1.01-5.063-2.85-6.906C16.36 2.12 13.91 1.099 11.86 1.099c-5.39 0-9.768 4.382-9.772 9.77-.001 1.956.499 3.864 1.442 5.507l-.996 3.636 3.731-.979zm12.012-6.52c-.3-.15-1.771-.875-2.046-.975-.276-.1-.476-.15-.676.15-.2.3-.776.975-.951 1.175-.175.2-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.793-1.49-1.773-1.665-2.073-.175-.3-.019-.462.13-.611.135-.134.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.676-1.625-.926-2.225-.244-.589-.492-.51-.676-.52-.175-.008-.376-.01-.576-.01-.2 0-.526.075-.801.375-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.11 3.224 5.116 4.525.715.31 1.273.495 1.708.634.718.228 1.37.196 1.885.12.575-.086 1.771-.725 2.021-1.425.25-.7.25-1.3 0-1.425a.86.86 0 0 0-.25-.075z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Local styles */}
      <style jsx global>{`
        .modal-close-btn:hover {
          background-color: var(--gold-primary) !important;
          color: var(--bg-obsidian) !important;
          border-color: var(--gold-primary) !important;
        }
        .live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #25D366;
          box-shadow: 0 0 6px #25D366;
          animation: pulse 1.5s infinite;
        }
        @keyframes pulse {
          0% { transform: scale(0.9); opacity: 0.7; }
          50% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(0.9); opacity: 0.7; }
        }
        .vr-grid-lines {
          position: absolute;
          width: 200%;
          height: 200%;
          background-image: 
            linear-gradient(rgba(212,175,55,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,175,55,0.05) 1px, transparent 1px);
          background-size: 40px 40px;
          transform: perspective(500px) rotateX(60deg) translateY(-50px);
          animation: vrGridScroll 20s linear infinite;
        }
        @keyframes vrGridScroll {
          0% { background-position: 0 0; }
          100% { background-position: 0 400px; }
        }
        .vr-glasses-icon {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
          100% { transform: translateY(0px); }
        }
        .vr-scanner-ring {
          box-shadow: 0 0 15px var(--gold-glow);
          animation: glowPulse 2s infinite alternate;
        }
        @keyframes glowPulse {
          0% { box-shadow: 0 0 5px var(--gold-glow); border-color: var(--gold-dark); }
          100% { box-shadow: 0 0 25px rgba(212,175,55,0.4); border-color: var(--gold-light); }
        }
        .wa-link:hover {
          text-decoration: underline !important;
          opacity: 0.8;
        }
        @media (max-width: 768px) {
          .modal-grid {
            grid-template-columns: 1fr !important;
          }
          .modal-grid > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid rgba(255,255,255,0.05);
          }
          .modal-backdrop {
            padding: 0.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}
