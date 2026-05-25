"use client";
import React, { useState } from "react";

export default function InvestmentSuite() {
  const [activeTool, setActiveTool] = useState("currency"); // currency, yield

  // Currency Converter State
  const [foreignVal, setForeignVal] = useState("1000000"); // 1 Million default
  const [selectedCur, setSelectedCur] = useState("USD");
  
  const rates = {
    USD: 83.50,
    GBP: 105.80,
    AED: 22.73,
    EUR: 90.65
  };

  const currencySymbols = {
    USD: "$",
    GBP: "£",
    AED: "AED ",
    EUR: "€"
  };

  const convertToInr = () => {
    const amount = parseFloat(foreignVal) || 0;
    const rate = rates[selectedCur];
    const totalInr = amount * rate;
    const crore = totalInr / 10000000;
    return {
      raw: totalInr,
      formatted: new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(totalInr),
      croreStr: `₹${crore.toFixed(2)} Crore`
    };
  };

  const converted = convertToInr();

  // Yield Calculator State
  const [propPriceCr, setPropPriceCr] = useState("5"); // 5 Crore
  const [monthlyRentLakh, setMonthlyRentLakh] = useState("1.5"); // 1.5 Lakh
  const [appreciationPercent, setAppreciationPercent] = useState("8"); // 8%

  const calculateYield = () => {
    const price = (parseFloat(propPriceCr) || 0) * 10000000; // in INR
    const monthlyRent = (parseFloat(monthlyRentLakh) || 0) * 100000; // in INR
    const annualRent = monthlyRent * 12;
    const appRate = (parseFloat(appreciationPercent) || 0) / 100;

    const rentalYield = price > 0 ? (annualRent / price) * 100 : 0;
    const appreciationValue = price * appRate;
    const totalFirstYearGain = annualRent + appreciationValue;
    const totalReturnPercent = price > 0 ? (totalFirstYearGain / price) * 100 : 0;

    return {
      rentalYield: rentalYield.toFixed(2),
      appreciationValCr: (appreciationValue / 10000000).toFixed(2),
      totalGainCr: (totalFirstYearGain / 10000000).toFixed(2),
      totalReturnPercent: totalReturnPercent.toFixed(2)
    };
  };

  const yieldData = calculateYield();

  return (
    <div id="calculators" className="section-padding" style={{ borderTop: "1px solid rgba(179,142,93,0.15)", background: "rgba(245,244,240,0.4)" }}>
      <div className="container-custom">
        
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span style={{ fontSize: "0.85rem", textTransform: "uppercase", color: "var(--gold-primary)", letterSpacing: "0.2em", fontFamily: "var(--font-serif)" }}>
            HNI & NRI SUITE
          </span>
          <h2 style={{ fontSize: "2.5rem", marginTop: "0.5rem" }}>FINANCIAL PORTAL</h2>
          <div className="gold-decor-center" />
          <p style={{ maxWidth: "600px", margin: "0 auto" }}>
            Make informed decisions. Evaluate global wealth conversions and asset appreciation yields for premium Maharashtra and Gujarat assets.
          </p>
        </div>

        {/* Tab Selection */}
        <div style={{ display: "flex", justifyContent: "center", gap: "2rem", marginBottom: "3rem" }}>
          <button
            onClick={() => setActiveTool("currency")}
            style={{
              background: "transparent",
              border: "none",
              color: activeTool === "currency" ? "var(--gold-primary)" : "var(--text-muted)",
              fontFamily: "var(--font-serif)",
              fontSize: "1.2rem",
              paddingBottom: "0.5rem",
              cursor: "pointer",
              borderBottom: activeTool === "currency" ? "2px solid var(--gold-primary)" : "2px solid transparent",
              transition: "var(--transition-smooth)"
            }}
          >
            GLOBAL WEALTH CONVERTER
          </button>
          <button
            onClick={() => setActiveTool("yield")}
            style={{
              background: "transparent",
              border: "none",
              color: activeTool === "yield" ? "var(--gold-primary)" : "var(--text-muted)",
              fontFamily: "var(--font-serif)",
              fontSize: "1.2rem",
              paddingBottom: "0.5rem",
              cursor: "pointer",
              borderBottom: activeTool === "yield" ? "2px solid var(--gold-primary)" : "2px solid transparent",
              transition: "var(--transition-smooth)"
            }}
          >
            ASSET YIELD CALCULATOR
          </button>
        </div>

        {/* Calculator Body */}
        <div className="glass-panel" style={{ maxWidth: "800px", margin: "0 auto", padding: "2.5rem", border: "1px solid var(--glass-border)" }}>
          
          {/* Tool 1: Currency Converter */}
          {activeTool === "currency" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "2.5rem" }} className="calc-split">
              {/* Inputs */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold-muted)" }}>
                    Source Currency
                  </label>
                  <select
                    value={selectedCur}
                    onChange={(e) => setSelectedCur(e.target.value)}
                    style={{
                      background: "#f8f7f5",
                      border: "1px solid rgba(179,142,93,0.3)",
                      color: "var(--text-primary)",
                      padding: "0.8rem",
                      fontFamily: "var(--font-sans)",
                      fontSize: "1rem",
                      cursor: "pointer",
                      width: "100%",
                      outline: "none",
                      appearance: "auto"
                    }}
                  >
                    <option value="USD" style={{ background: "#f8f7f5" }}>USD - US Dollar</option>
                    <option value="GBP" style={{ background: "#f8f7f5" }}>GBP - British Pound</option>
                    <option value="AED" style={{ background: "#f8f7f5" }}>AED - UAE Dirham</option>
                    <option value="EUR" style={{ background: "#f8f7f5" }}>EUR - Euro</option>
                  </select>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gold-muted)" }}>
                    Amount ({selectedCur})
                  </label>
                  <div style={{ position: "relative" }}>
                    <span style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>
                      {currencySymbols[selectedCur]}
                    </span>
                    <input
                      type="number"
                      value={foreignVal}
                      onChange={(e) => setForeignVal(e.target.value)}
                      placeholder="Enter amount"
                      style={{
                        width: "100%",
                        background: "#f8f7f5",
                        border: "1px solid rgba(179,142,93,0.3)",
                        color: "var(--text-primary)",
                        padding: "0.8rem 1rem 0.8rem 2.2rem",
                        fontSize: "1rem"
                      }}
                      className="calc-input"
                    />
                  </div>
                </div>

                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontStyle: "italic", borderTop: "1px solid rgba(179,142,93,0.15)", paddingTop: "1rem" }}>
                  * Benchmark conversions based on active international banking corridors. 1 {selectedCur} = ₹{rates[selectedCur]} INR.
                </div>
              </div>

              {/* Outputs */}
              <div style={{
                background: "rgba(179, 142, 93, 0.05)",
                border: "1px solid rgba(179, 142, 93, 0.2)",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center"
              }}>
                <span style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-muted)", letterSpacing: "0.15em", marginBottom: "0.5rem" }}>
                  INDIAN RUPEE EQUIVALENT
                </span>
                <span style={{ fontSize: "2.8rem", color: "var(--gold-primary)", fontFamily: "var(--font-serif)", fontWeight: "600", margin: "0.5rem 0" }} className="shimmer-text">
                  {converted.croreStr}
                </span>
                <span style={{ fontSize: "1.1rem", color: "var(--text-primary)", fontWeight: "300" }}>
                  {converted.formatted}
                </span>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "1.5rem" }}>
                  This liquidity strength makes you eligible for properties like <strong style={{ color: "var(--text-primary)" }}>The Sabarmati Signature Estate</strong> or luxury high-rises in Pune.
                </p>
              </div>
            </div>
          )}

          {/* Tool 2: Yield Projections */}
          {activeTool === "yield" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "2.5rem" }} className="calc-split">
              {/* Inputs */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-muted)" }}>
                    Property Valuation (₹ Crore)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={propPriceCr}
                    onChange={(e) => setPropPriceCr(e.target.value)}
                    style={{
                      width: "100%",
                      background: "#f8f7f5",
                      border: "1px solid rgba(179,142,93,0.3)",
                      color: "var(--text-primary)",
                      padding: "0.8rem",
                      fontSize: "0.95rem"
                    }}
                    className="calc-input"
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-muted)" }}>
                    Expected Monthly Rent (₹ Lakh)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={monthlyRentLakh}
                    onChange={(e) => setMonthlyRentLakh(e.target.value)}
                    style={{
                      width: "100%",
                      background: "#f8f7f5",
                      border: "1px solid rgba(179,142,93,0.3)",
                      color: "var(--text-primary)",
                      padding: "0.8rem",
                      fontSize: "0.95rem"
                    }}
                    className="calc-input"
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-muted)" }}>
                    Annual Appreciation Projections (%)
                  </label>
                  <input
                    type="number"
                    value={appreciationPercent}
                    onChange={(e) => setAppreciationPercent(e.target.value)}
                    style={{
                      width: "100%",
                      background: "#f8f7f5",
                      border: "1px solid rgba(179,142,93,0.3)",
                      color: "var(--text-primary)",
                      padding: "0.8rem",
                      fontSize: "0.95rem"
                    }}
                    className="calc-input"
                  />
                </div>
              </div>

              {/* Yield Analysis Outputs */}
              <div style={{
                background: "#fafaf8",
                border: "1px solid rgba(179,142,93,0.2)",
                padding: "1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "1.2rem"
              }}>
                <span style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-muted)", letterSpacing: "0.1em" }}>
                  ESTIMATED YEAR 1 RETURN
                </span>
                
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(179,142,93,0.15)", paddingBottom: "0.5rem" }}>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Gross Rental Yield</span>
                  <span style={{ fontSize: "1.2rem", fontWeight: "600", color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}>
                    {yieldData.rentalYield}% / yr
                  </span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(179,142,93,0.15)", paddingBottom: "0.5rem" }}>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Capital appreciation growth</span>
                  <span style={{ fontSize: "1.2rem", fontWeight: "600", color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}>
                    + ₹{yieldData.appreciationValCr} Crore
                  </span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(179,142,93,0.15)", paddingBottom: "0.5rem" }}>
                  <span style={{ fontSize: "0.85rem", color: "var(--gold-muted)" }}>Combined Gain (Rent + Value)</span>
                  <span style={{ fontSize: "1.2rem", fontWeight: "600", color: "var(--gold-primary)", fontFamily: "var(--font-serif)" }}>
                    ₹{yieldData.totalGainCr} Crore
                  </span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.9rem", color: "var(--text-primary)", fontWeight: "500" }}>Expected Return Rate</span>
                  <span style={{ fontSize: "1.5rem", fontWeight: "700", color: "#25D366", fontFamily: "var(--font-serif)" }}>
                    {yieldData.totalReturnPercent}%
                  </span>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Local styles */}
      <style jsx>{`
        .calc-input:focus {
          border-color: var(--gold-primary) !important;
          outline: none;
          box-shadow: 0 0 10px rgba(212,175,55,0.1);
        }
        @media (max-width: 768px) {
          .calc-split {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}
