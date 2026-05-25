"use client";
import React from "react";

export default function PropertyFilter({
  filters,
  setFilters,
  propertyTypes,
  states,
  budgets
}) {
  const handleStateChange = (state) => {
    setFilters((prev) => ({ ...prev, state }));
  };

  const handleTypeChange = (type) => {
    setFilters((prev) => ({ ...prev, type }));
  };

  const handleBudgetChange = (budgetVal) => {
    setFilters((prev) => ({ ...prev, budgetRange: budgetVal }));
  };

  const handleSearchChange = (e) => {
    setFilters((prev) => ({ ...prev, query: e.target.value }));
  };

  return (
    <div className="glass-panel filter-container" style={{ padding: "2rem", marginBottom: "3rem", border: "1px solid var(--glass-border)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }} className="filter-top-row">
        
        {/* Search */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold-muted)" }}>Search properties</label>
          <div style={{ position: "relative" }}>
            <input
              type="text"
              placeholder="e.g., Lonavala, Sea View, Penthouse..."
              value={filters.query}
              onChange={handleSearchChange}
              style={{
                width: "100%",
                background: "#f8f7f5",
                border: "1px solid rgba(179,142,93,0.3)",
                color: "var(--text-primary)",
                padding: "0.8rem 1rem 0.8rem 2.5rem",
                fontFamily: "var(--font-sans)",
                fontSize: "0.95rem",
                transition: "var(--transition-smooth)"
              }}
              className="filter-input"
            />
            <svg
              style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "var(--gold-muted)" }}
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
        </div>

        {/* State Selection */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold-muted)" }}>Region</label>
          <select
            value={filters.state}
            onChange={(e) => handleStateChange(e.target.value)}
            style={{
              background: "#f8f7f5",
              border: "1px solid rgba(179,142,93,0.3)",
              color: "var(--text-primary)",
              padding: "0.8rem 1rem",
              fontFamily: "var(--font-sans)",
              fontSize: "0.95rem",
              cursor: "pointer",
              outline: "none",
              width: "100%",
              appearance: "auto"
            }}
            className="filter-select"
          >
            {states.map((st) => (
              <option key={st} value={st} style={{ background: "#f8f7f5", color: "var(--text-primary)" }}>
                {st === "All" ? "All Regions" : st}
              </option>
            ))}
          </select>
        </div>

        {/* Budget Selection */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold-muted)" }}>Investment Size</label>
          <select
            value={filters.budgetRange}
            onChange={(e) => handleBudgetChange(e.target.value)}
            style={{
              background: "#f8f7f5",
              border: "1px solid rgba(179,142,93,0.3)",
              color: "var(--text-primary)",
              padding: "0.8rem 1rem",
              fontFamily: "var(--font-sans)",
              fontSize: "0.95rem",
              cursor: "pointer",
              outline: "none",
              width: "100%",
              appearance: "auto"
            }}
            className="filter-select"
          >
            {budgets.map((bg) => (
              <option key={bg.value} value={bg.value} style={{ background: "#f8f7f5", color: "var(--text-primary)" }}>
                {bg.label}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Property Type Pills */}
      <div>
        <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold-muted)", display: "block", marginBottom: "0.8rem" }}>
          Property Category
        </label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem" }}>
          {propertyTypes.map((type) => {
            const active = filters.type === type;
            return (
              <button
                key={type}
                onClick={() => handleTypeChange(type)}
                style={{
                  background: active ? "var(--gold-primary)" : "#ffffff",
                  color: active ? "#ffffff" : "var(--text-primary)",
                  border: active ? "1px solid var(--gold-primary)" : "1px solid rgba(179,142,93,0.3)",
                  padding: "0.5rem 1.2rem",
                  fontSize: "0.85rem",
                  fontFamily: "var(--font-serif)",
                  letterSpacing: "0.05em",
                  cursor: "pointer",
                  transition: "var(--transition-smooth)",
                  boxShadow: active ? "0 2px 8px rgba(179,142,93,0.25)" : "none"
                }}
                className={`filter-pill ${active ? "active-pill" : ""}`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Embedded Styles */}
      <style jsx>{`
        .filter-input:focus {
          border-color: var(--gold-primary) !important;
          outline: none;
          box-shadow: 0 0 10px rgba(179,142,93,0.15);
        }
        .filter-select:focus {
          border-color: var(--gold-primary) !important;
          box-shadow: 0 0 10px rgba(179,142,93,0.15);
        }
        .filter-pill:hover {
          border-color: var(--gold-primary) !important;
          color: var(--gold-primary);
          background: rgba(179,142,93,0.06) !important;
        }
        .filter-pill.active-pill:hover {
          color: #ffffff !important;
          background-color: var(--gold-muted) !important;
        }
        @media (max-width: 768px) {
          .filter-top-row {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
        }
      `}</style>
    </div>
  );
}
