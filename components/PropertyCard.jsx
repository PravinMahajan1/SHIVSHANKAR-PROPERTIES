"use client";
import React from "react";

export default function PropertyCard({ property, onViewDetails, isSaved, onToggleSave }) {
  return (
    <div className="glass-card property-card-wrapper" style={{ overflow: "hidden", display: "flex", flexDirection: "column", position: "relative" }}>
      
      {/* Property Image & Location Badge */}
      <div style={{ position: "relative", height: "260px", overflow: "hidden" }}>
        <img
          src={property.image}
          alt={property.name}
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}
          className="property-card-img"
        />
        
        {/* Shadow Overlay */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(9,10,12,0.85))",
          pointerEvents: "none"
        }} />

        {/* Location Badge */}
        <div style={{
          position: "absolute",
          top: "1rem",
          left: "1rem",
          background: "rgba(9, 10, 12, 0.85)",
          border: "1px solid var(--gold-primary)",
          padding: "0.3rem 0.8rem",
          fontSize: "0.75rem",
          fontFamily: "var(--font-serif)",
          letterSpacing: "0.1em",
          color: "var(--gold-primary)",
          textTransform: "uppercase"
        }}>
          {property.city}, {property.state}
        </div>

        {/* Save Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(property.id);
          }}
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            background: "rgba(9, 10, 12, 0.8)",
            border: isSaved ? "1px solid var(--gold-primary)" : "1px solid rgba(255,255,255,0.2)",
            borderRadius: "50%",
            width: "38px",
            height: "38px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "var(--transition-smooth)"
          }}
          className="save-btn-circle"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill={isSaved ? "var(--gold-primary)" : "none"} stroke={isSaved ? "var(--gold-primary)" : "#ffffff"} strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Price Tag */}
        <div style={{
          position: "absolute",
          bottom: "1rem",
          left: "1.5rem",
          fontSize: "1.5rem",
          fontFamily: "var(--font-serif)",
          fontWeight: "600",
          color: "#ffffff"
        }}>
          {property.priceStr}
        </div>

        {/* Property Type Badge */}
        <div style={{
          position: "absolute",
          bottom: "1rem",
          right: "1.5rem",
          fontSize: "0.75rem",
          color: "var(--text-muted)",
          textTransform: "uppercase",
          letterSpacing: "0.15em",
          borderBottom: "1px solid var(--gold-primary)",
          paddingBottom: "2px"
        }}>
          {property.type}
        </div>
      </div>

      {/* Property Details */}
      <div style={{ padding: "1.8rem", display: "flex", flexDirection: "column", flexGrow: 1 }}>
        <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem", lineHeight: "1.4" }} className="property-title">
          {property.name}
        </h3>
        
        <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", flexGrow: 1, marginBottom: "1.5rem", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical" }}>
          {property.description}
        </p>

        {/* Specs Grid */}
        <div style={{
          display: "flex",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          padding: "0.8rem 0",
          marginBottom: "1.5rem",
          justifyContent: "space-between"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold-muted)" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span style={{ fontSize: "0.85rem", color: "var(--text-primary)" }}>{property.bhk} BHK</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold-muted)" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="9" y1="3" x2="9" y2="21" />
              <line x1="15" y1="3" x2="15" y2="21" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="3" y1="15" x2="21" y2="15" />
            </svg>
            <span style={{ fontSize: "0.85rem", color: "var(--text-primary)" }}>{property.area}</span>
          </div>
        </div>

        {/* Actions */}
        <button
          onClick={onViewDetails}
          className="btn-card-action"
          style={{
            background: "transparent",
            color: "var(--gold-primary)",
            border: "1px solid rgba(212, 175, 55, 0.4)",
            padding: "0.8rem",
            fontFamily: "var(--font-serif)",
            fontSize: "0.85rem",
            letterSpacing: "0.1em",
            cursor: "pointer",
            width: "100%",
            transition: "var(--transition-smooth)"
          }}
        >
          VIEW PRIVATE FILES
        </button>
      </div>

      {/* Local Styles for Property Card */}
      <style jsx>{`
        .property-card-wrapper:hover .property-card-img {
          transform: scale(1.1);
        }
        .save-btn-circle:hover {
          background-color: var(--gold-primary) !important;
        }
        .save-btn-circle:hover svg {
          stroke: var(--bg-obsidian) !important;
          fill: var(--bg-obsidian) !important;
        }
        .btn-card-action:hover {
          background-color: var(--gold-primary) !important;
          color: var(--bg-obsidian) !important;
          border-color: var(--gold-primary) !important;
          box-shadow: 0 4px 10px var(--gold-glow);
        }
        .property-title {
          transition: var(--transition-smooth);
        }
        .property-card-wrapper:hover .property-title {
          color: var(--gold-primary);
        }
      `}</style>
    </div>
  );
}
