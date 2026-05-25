"use client";
import React, { useState, useEffect } from "react";

export default function ConsultationForm({ prefilledPropertyName }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "Both",
    transport: "Chauffeur",
    date: "",
    time: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState(null);

  useEffect(() => {
    if (prefilledPropertyName) {
      setFormData((prev) => ({
        ...prev,
        message: `I would like to schedule a private walkthrough and receive the confidential investor dossier for "${prefilledPropertyName}".`
      }));
    }
  }, [prefilledPropertyName]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert("Please populate the primary contact channels (Name, Email, and Phone) so your private broker can authenticate the request.");
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate luxury API booking authentication
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedTicket({
        ticketId: "SS-" + Math.floor(100000 + Math.random() * 900000),
        client: formData.fullName,
        phone: formData.phone,
        transport: formData.transport,
        region: formData.location,
        dateTime: `${formData.date || "To be arranged"} at ${formData.time || "To be arranged"}`,
        timestamp: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
      });
    }, 1500);
  };

  return (
    <div id="concierge" className="section-padding" style={{ borderTop: "1px solid rgba(179,142,93,0.15)" }}>
      <div className="container-custom" style={{ maxWidth: "900px" }}>
        
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span style={{ fontSize: "0.85rem", textTransform: "uppercase", color: "var(--gold-primary)", letterSpacing: "0.2em", fontFamily: "var(--font-serif)" }}>
            WHITE-GLOVE CONCIERGE
          </span>
          <h2 style={{ fontSize: "2.5rem", marginTop: "0.5rem" }}>VIP PRIVATE SHOWINGS</h2>
          <div className="gold-decor-center" />
          <p style={{ maxWidth: "600px", margin: "0 auto" }}>
            Schedule an exclusive preview. Choose chauffeured road transfers, private helicopter transfers, or a secure virtual vault consultation.
          </p>
        </div>

        {/* Form Container */}
        <div className="glass-panel" style={{ padding: "3rem", border: "1px solid var(--gold-primary)", position: "relative" }}>
          
          {!submittedTicket ? (
            <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.8rem" }} className="form-grid">
              
              {/* Client Name */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                <label style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-muted)", letterSpacing: "0.05em" }}>
                  Full Name / Entity Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Vikramaditya Birla"
                  required
                  style={{
                    width: "100%",
                    background: "#f8f7f5",
                    border: "1px solid rgba(179,142,93,0.25)",
                    color: "var(--text-primary)",
                    padding: "0.8rem",
                    fontSize: "0.95rem"
                  }}
                  className="vip-input"
                />
              </div>

              {/* Client Email */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                <label style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-muted)", letterSpacing: "0.05em" }}>
                  Private Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. client@entity.com"
                  required
                  style={{
                    width: "100%",
                    background: "#f8f7f5",
                    border: "1px solid rgba(179,142,93,0.25)",
                    color: "var(--text-primary)",
                    padding: "0.8rem",
                    fontSize: "0.95rem"
                  }}
                  className="vip-input"
                />
              </div>

              {/* Client Phone */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                <label style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-muted)", letterSpacing: "0.05em" }}>
                  Contact Number (WhatsApp Enabled) *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +91 98200 XXXXX / +1 XX XXX XX"
                  required
                  style={{
                    width: "100%",
                    background: "#f8f7f5",
                    border: "1px solid rgba(179,142,93,0.25)",
                    color: "var(--text-primary)",
                    padding: "0.8rem",
                    fontSize: "0.95rem"
                  }}
                  className="vip-input"
                />
              </div>

              {/* Target Location */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                <label style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-muted)", letterSpacing: "0.05em" }}>
                  Region of Interest
                </label>
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  style={{
                    background: "#f8f7f5",
                    border: "1px solid rgba(179,142,93,0.25)",
                    color: "var(--text-primary)",
                    padding: "0.8rem",
                    fontSize: "0.95rem",
                    cursor: "pointer"
                  }}
                >
                  <option value="Maharashtra">Maharashtra (Mumbai, Lonavala, Pune, Alibaug)</option>
                  <option value="Gujarat">Gujarat (Gift City, Ahmedabad, Surat)</option>
                  <option value="Both">Both Regions</option>
                </select>
              </div>

              {/* Concierge showing transport selection */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                <label style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-muted)", letterSpacing: "0.05em" }}>
                  Private Showing Mode
                </label>
                <select
                  name="transport"
                  value={formData.transport}
                  onChange={handleChange}
                  style={{
                    background: "#f8f7f5",
                    border: "1px solid rgba(179,142,93,0.25)",
                    color: "var(--text-primary)",
                    padding: "0.8rem",
                    fontSize: "0.95rem",
                    cursor: "pointer"
                  }}
                >
                  <option value="Chauffeur">Mercedes S-Class Chauffeur Service</option>
                  <option value="Helicopter">Private Helicopter Charter (Heliport to Site)</option>
                  <option value="Yacht">Coastal Yacht Charter (For Alibaug Beachfronts)</option>
                  <option value="Virtual">Virtual Private Lounge walkthrough (Secure connection)</option>
                </select>
              </div>

              {/* Date & Time */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-muted)" }}>Target Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    style={{
                      background: "#f8f7f5",
                      border: "1px solid rgba(179,142,93,0.25)",
                      color: "var(--text-primary)",
                      padding: "0.75rem",
                      fontSize: "0.9rem"
                    }}
                    className="vip-input"
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-muted)" }}>Target Time</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    style={{
                      background: "#f8f7f5",
                      border: "1px solid rgba(179,142,93,0.25)",
                      color: "var(--text-primary)",
                      padding: "0.75rem",
                      fontSize: "0.9rem"
                    }}
                    className="vip-input"
                  />
                </div>
              </div>

              {/* Consultation Message */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", gridColumn: "1 / -1" }}>
                <label style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--gold-muted)", letterSpacing: "0.05em" }}>
                  Confidential Instructions / Special Accommodations
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="State any dietary requirements, security detail guidelines, or specific asset focus..."
                  style={{
                    width: "100%",
                    background: "#f8f7f5",
                    border: "1px solid rgba(179,142,93,0.25)",
                    color: "var(--text-primary)",
                    padding: "0.8rem",
                    fontSize: "0.95rem",
                    resize: "none"
                  }}
                  className="vip-input"
                />
              </div>

              {/* Submit button */}
              <div style={{ gridColumn: "1 / -1", marginTop: "1rem" }}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-gold"
                  style={{ width: "100%", justifyContent: "center", padding: "1.2rem" }}
                >
                  {isSubmitting ? (
                    <span className="shimmer-text">AUTHENTICATING VIP PROTOCOLS...</span>
                  ) : (
                    "INITIALIZE SECURE RESERVATION REQUEST"
                  )}
                </button>
              </div>

            </form>
          ) : (
            
            /* Reservation Pass / Ticket Output */
            <div
              style={{
                border: "2px solid var(--gold-primary)",
                background: "rgba(212,175,55,0.03)",
                padding: "2.5rem",
                textAlign: "center",
                animation: "fadeIn 0.6s ease-in-out"
              }}
              className="reservation-ticket"
            >
              <div style={{
                fontSize: "0.75rem",
                border: "1px solid var(--gold-primary)",
                color: "var(--gold-primary)",
                display: "inline-block",
                padding: "0.3rem 1.5rem",
                letterSpacing: "0.2em",
                fontFamily: "var(--font-serif)",
                textTransform: "uppercase",
                marginBottom: "1.5rem"
              }}>
                RESERVATION CONFIRMED
              </div>
              
              <h3 style={{ fontSize: "2rem", fontFamily: "var(--font-serif)", marginBottom: "1rem" }}>
                PASS CODE: {submittedTicket.ticketId}
              </h3>
              
              <p style={{ color: "var(--text-primary)", fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                Welcome, <strong style={{ color: "var(--gold-primary)" }}>{submittedTicket.client}</strong>. Your showing request has been authenticated.
              </p>

              {/* Ticket details grid */}
              <div style={{
                maxWidth: "500px",
                margin: "0 auto 2rem",
                borderTop: "1px dashed rgba(179,142,93,0.3)",
                borderBottom: "1px dashed rgba(179,142,93,0.3)",
                padding: "1.5rem 0",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1.2rem",
                textAlign: "left"
              }} className="ticket-details">
                <div>
                  <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Showing Mode:</span>
                  <p style={{ color: "var(--text-primary)", fontSize: "0.9rem", fontWeight: "600" }}>{submittedTicket.transport}</p>
                </div>
                <div>
                  <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Selected Region:</span>
                  <p style={{ color: "var(--text-primary)", fontSize: "0.9rem", fontWeight: "600" }}>{submittedTicket.region}</p>
                </div>
                <div>
                  <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Scheduled Time Slot:</span>
                  <p style={{ color: "var(--text-primary)", fontSize: "0.9rem", fontWeight: "600" }}>{submittedTicket.dateTime}</p>
                </div>
                <div>
                  <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Verification Date:</span>
                  <p style={{ color: "var(--text-primary)", fontSize: "0.9rem", fontWeight: "600" }}>{submittedTicket.timestamp}</p>
                </div>
              </div>

              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", maxWidth: "450px", margin: "0 auto 2rem" }}>
                A dedicated senior relationship advisor from SHIVSHANKAR Properties is dispatching the NDA dossier and coordinate details to your contact number <strong style={{ color: "var(--text-primary)" }}>{submittedTicket.phone}</strong>.
              </p>

              <button
                onClick={() => setSubmittedTicket(null)}
                style={{
                  background: "transparent",
                  color: "var(--gold-primary)",
                  border: "1px solid var(--gold-primary)",
                  padding: "0.6rem 2rem",
                  fontFamily: "var(--font-serif)",
                  fontSize: "0.8rem",
                  letterSpacing: "0.05em",
                  cursor: "pointer",
                  transition: "var(--transition-smooth)"
                }}
                className="btn-new-booking"
              >
                REQUEST ANOTHER RESERVATION
              </button>
            </div>
          )}

        </div>

      </div>

      {/* Local Styles */}
      <style jsx>{`
        .vip-input:focus {
          border-color: var(--gold-primary) !important;
          outline: none;
          box-shadow: 0 0 10px rgba(212,175,55,0.1);
        }
        .btn-new-booking:hover {
          background-color: var(--gold-glow);
          transform: translateY(-1px);
        }
        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr !important;
            gap: 1.2rem !important;
          }
          .ticket-details {
            grid-template-columns: 1fr !important;
            gap: 0.8rem !important;
          }
        }
      `}</style>
    </div>
  );
}
