"use client";
import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";
import PropertyFilter from "@/components/PropertyFilter";
import PropertyModal from "@/components/PropertyModal";
import InvestmentSuite from "@/components/InvestmentSuite";
import SavedPortfolio from "@/components/SavedPortfolio";
import ConsultationForm from "@/components/ConsultationForm";
import { properties } from "@/data/properties";

export default function Home() {
  // Saved properties state (synced with localStorage)
  const [savedIds, setSavedIds] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [prefilledBookingName, setPrefilledBookingName] = useState("");

  // Filtering State
  const [filters, setFilters] = useState({
    query: "",
    state: "All",
    type: "All",
    budgetRange: "All"
  });

  // Custom Cursor coordinates state
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorHovered, setCursorHovered] = useState(false);

  // Sync saved list from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("shivshankar_saved_ids");
    if (stored) {
      try {
        setSavedIds(JSON.parse(stored));
      } catch (e) {
        console.error("Error reading portfolio storage:", e);
      }
    }
  }, []);

  // Track cursor movement for interactive ambient desktop cursor
  useEffect(() => {
    const updateCursor = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    
    const handleMouseOver = (e) => {
      const isInteractive = e.target.closest("button, a, input, select, textarea");
      setCursorHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", updateCursor);
    window.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mousemove", updateCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  // Toggle saving properties
  const handleToggleSave = (id) => {
    let updated;
    if (savedIds.includes(id)) {
      updated = savedIds.filter((x) => x !== id);
    } else {
      updated = [...savedIds, id];
    }
    setSavedIds(updated);
    localStorage.setItem("shivshankar_saved_ids", JSON.stringify(updated));
  };

  // Remove property from Saved Drawer
  const handleRemoveProperty = (id) => {
    const updated = savedIds.filter((x) => x !== id);
    setSavedIds(updated);
    localStorage.setItem("shivshankar_saved_ids", JSON.stringify(updated));
  };

  // Scroll smoothly to reservation panel
  const handleScrollToBooking = (propertyName) => {
    setPrefilledBookingName(propertyName);
    const element = document.getElementById("concierge");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Dynamic filter processing
  const filteredProperties = properties.filter((prop) => {
    // 1. Text Search matching name, city, state, description, amenities
    if (filters.query) {
      const q = filters.query.toLowerCase();
      const matchName = prop.name.toLowerCase().includes(q);
      const matchCity = prop.city.toLowerCase().includes(q);
      const matchState = prop.state.toLowerCase().includes(q);
      const matchDesc = prop.description.toLowerCase().includes(q);
      const matchAmenity = prop.amenities.some((a) => a.toLowerCase().includes(q));
      if (!matchName && !matchCity && !matchState && !matchDesc && !matchAmenity) {
        return false;
      }
    }

    // 2. Region / State filter
    if (filters.state !== "All" && prop.state !== filters.state) {
      return false;
    }

    // 3. Property Type filter
    if (filters.type !== "All" && prop.type !== filters.type) {
      return false;
    }

    // 4. Budget Range filter
    if (filters.budgetRange !== "All") {
      if (filters.budgetRange === "under10") {
        if (prop.price >= 10) return false;
      } else if (filters.budgetRange === "10to20") {
        if (prop.price < 10 || prop.price > 20) return false;
      } else if (filters.budgetRange === "above20") {
        if (prop.price <= 20) return false;
      }
    }

    return true;
  });

  const savedPropertiesList = properties.filter((p) => savedIds.includes(p.id));

  // Extract categories for filters dynamically
  const propertyTypes = ["All", "Bungalow", "Villa", "Penthouse", "Apartment", "Gated-Community"];
  const states = ["All", "Maharashtra", "Gujarat"];
  const budgets = [
    { label: "All Investment Sizes", value: "All" },
    { label: "₹3 Crore - ₹10 Crore", value: "under10" },
    { label: "₹10 Crore - ₹20 Crore", value: "10to20" },
    { label: "₹20 Crore+", value: "above20" }
  ];

  return (
    <main style={{ minHeight: "100vh", position: "relative" }}>
      
      {/* Custom Desktop Floating Cursor */}
      <div
        className="custom-cursor"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          width: cursorHovered ? "48px" : "24px",
          height: cursorHovered ? "48px" : "24px",
          backgroundColor: cursorHovered ? "var(--gold-glow)" : "transparent",
          borderColor: cursorHovered ? "var(--gold-light)" : "var(--gold-primary)"
        }}
      />

      {/* Sticky Header Nav */}
      <Navbar openSavedDrawer={() => setDrawerOpen(true)} savedCount={savedIds.length} />

      {/* Hero Sanctuary */}
      <section
        id="hero"
        style={{
          position: "relative",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background: "linear-gradient(rgba(255,252,248,0.55), rgba(250,248,245,0.92))"
        }}
      >
        {/* Background Visual Texture */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.25,
          zIndex: -1,
          animation: "zoomPan 25s infinite alternate"
        }} />

        {/* Ambient Blur Gradients */}
        <div style={{
          position: "absolute",
          top: "20%",
          left: "15%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
          zIndex: -1
        }} />
        <div style={{
          position: "absolute",
          bottom: "10%",
          right: "10%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)",
          filter: "blur(50px)",
          zIndex: -1
        }} />

        {/* Content Container */}
        <div className="container-custom" style={{ textAlign: "center", zIndex: 5, padding: "0 2rem" }}>
          
          <span style={{
            fontSize: "0.85rem",
            textTransform: "uppercase",
            color: "var(--gold-primary)",
            letterSpacing: "0.4em",
            fontFamily: "var(--font-serif)",
            display: "inline-block",
            marginBottom: "1rem"
          }} className="animate-fade-in">
            THE CHRONICLES OF MODERN LUXURY
          </span>
          
          <h1 style={{
            fontSize: "3.5rem",
            lineHeight: "1.15",
            marginBottom: "1.5rem",
            fontFamily: "var(--font-serif)",
            fontWeight: "400",
            maxWidth: "900px",
            marginLeft: "auto",
            marginRight: "auto"
          }} className="animate-fade-in-up brand-hero-title">
            THE ZENITH OF <span className="shimmer-text" style={{ fontWeight: "700", WebkitTextFillColor: "transparent" }}>SOPHISTICATED</span> LIVING
          </h1>

          <div className="gold-decor-center" />
          
          <p style={{
            fontSize: "1.1rem",
            color: "#3d3d50",
            maxWidth: "600px",
            marginLeft: "auto",
            marginRight: "auto",
            marginBottom: "3rem"
          }}>
            Curated estate portfolios in Maharashtra and Gujarat. Bespoke high-value residences starting above ₹3 Crore for discerning HNIs, NRIs, and institutional investors.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem" }}>
            <button
              onClick={() => {
                document.getElementById("collection").scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="btn-gold"
            >
              EXPLORE COLLECTION
            </button>
            <button
              onClick={() => handleScrollToBooking("")}
              className="btn-outline"
            >
              VIP REGISTRY
            </button>
          </div>
        </div>

        {/* Floating Indicator */}
        <div style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem"
        }}>
          <span style={{ fontSize: "0.65rem", textTransform: "uppercase", color: "var(--gold-muted)", letterSpacing: "0.2em" }}>SCROLL</span>
          <div style={{
            width: "16px",
            height: "26px",
            border: "1px solid var(--gold-primary)",
            borderRadius: "10px",
            position: "relative"
          }}>
            <div style={{
              width: "4px",
              height: "6px",
              background: "var(--gold-primary)",
              borderRadius: "50%",
              position: "absolute",
              top: "4px",
              left: "5px",
              animation: "scrollMouse 1.8s infinite"
            }} />
          </div>
        </div>
      </section>

      {/* Curated Collection Section */}
      <section id="collection" className="section-padding container-custom">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span style={{ fontSize: "0.85rem", textTransform: "uppercase", color: "var(--gold-primary)", letterSpacing: "0.2em", fontFamily: "var(--font-serif)" }}>
            CURATED COLLECTION
          </span>
          <h2 style={{ fontSize: "2.5rem", marginTop: "0.5rem" }}>ESTATE CATALOG</h2>
          <div className="gold-decor-center" />
          <p style={{ maxWidth: "600px", margin: "0 auto" }}>
            Refined bungalows, oceanfront estates, high-tech sky penthouses, and gated sanctuaries verified for absolute transparency and quality.
          </p>
        </div>

        {/* Filter component */}
        <PropertyFilter
          filters={filters}
          setFilters={setFilters}
          propertyTypes={propertyTypes}
          states={states}
          budgets={budgets}
        />

        {/* Grid of properties */}
        {filteredProperties.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "5rem 2rem",
            border: "1px dashed rgba(179,142,93,0.3)",
            background: "rgba(179,142,93,0.03)"
          }}>
            <h3 style={{ fontFamily: "var(--font-serif)", color: "var(--gold-primary)", marginBottom: "0.5rem" }}>
              NO MATCHING ESTATES FOUND
            </h3>
            <p style={{ color: "var(--text-muted)" }}>
              Please refine your search keywords or broaden your region and budget configurations.
            </p>
          </div>
        ) : (
          <div className="luxury-grid">
            {filteredProperties.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                onViewDetails={() => setSelectedProperty(prop)}
                isSaved={savedIds.includes(prop.id)}
                onToggleSave={handleToggleSave}
              />
            ))}
          </div>
        )}
      </section>

      {/* Heritage & Brand Section */}
      <section id="about" className="section-padding" style={{ background: "rgba(245,244,240,0.6)", borderTop: "1px solid rgba(179,142,93,0.15)", borderBottom: "1px solid rgba(179,142,93,0.15)" }}>
        <div className="container-custom" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "4rem", alignItems: "center" }} className="heritage-grid">
          
          {/* Brand Philosophy Text */}
          <div>
            <span style={{ fontSize: "0.85rem", textTransform: "uppercase", color: "var(--gold-primary)", letterSpacing: "0.2em", fontFamily: "var(--font-serif)" }}>
              OUR FOUNDATION
            </span>
            <h2 style={{ fontSize: "2.5rem", marginTop: "0.5rem", marginBottom: "1rem" }}>
              LEGACY & LEGITIMACY
            </h2>
            <div className="gold-decor" />
            
            <p style={{ marginBottom: "1.5rem" }}>
              At <strong>SHIVSHANKAR Properties</strong>, we do not simply broker transactions; we curate environments where generational legacies are preserved and celebrated. For decades, our brand has stood as the standard of high-end housing across Maharashtra and Gujarat, facilitating investments with ultimate legal clarity.
            </p>
            
            <p style={{ marginBottom: "2rem" }}>
              Every asset inside our portfolio is subjected to rigorous, triple-tier legal due diligence, title inspections, and RERA verification. We recognize that for our global NRI and HNI clients, transaction security is as critical as aesthetic architectural perfection.
            </p>

            {/* Three key trust blocks */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }} className="trust-grid">
              <div style={{ display: "flex", gap: "0.8rem", alignItems: "flex-start" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <div>
                  <h4 style={{ fontSize: "0.95rem", color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}>RERA Authenticated</h4>
                  <p style={{ fontSize: "0.8rem", marginTop: "0.2rem" }}>All properties have pre-verified RERA registry portfolios.</p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.8rem", alignItems: "flex-start" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <div>
                  <h4 style={{ fontSize: "0.95rem", color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}>Complete Privacy</h4>
                  <p style={{ fontSize: "0.8rem", marginTop: "0.2rem" }}>Client confidentiality guarded by strict legal NDA codes.</p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.8rem", alignItems: "flex-start", gridColumn: "1 / -1" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.5">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
                <div>
                  <h4 style={{ fontSize: "0.95rem", color: "var(--text-primary)", fontFamily: "var(--font-serif)" }}>NRI Fast-Track Channels</h4>
                  <p style={{ fontSize: "0.8rem", marginTop: "0.2rem" }}>Secure FEMA-compliant banking corridors and dedicated power-of-attorney services.</p>
                </div>
              </div>
            </div>

          </div>

          {/* Luxury image visual collage */}
          <div style={{ position: "relative", height: "480px" }} className="about-visual-column">
            
            {/* Primary Image */}
            <div style={{
              width: "80%",
              height: "360px",
              overflow: "hidden",
              border: "1px solid var(--gold-primary)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.12)"
            }}>
              <img
                src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80"
                alt="Luxury Lobby"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            {/* Overlapping Overlay Card */}
            <div
              className="glass-panel"
              style={{
                position: "absolute",
                bottom: "2rem",
                right: "0",
                width: "60%",
                padding: "2rem",
                border: "1px solid var(--glass-border)",
                textAlign: "center"
              }}
            >
              <span style={{ fontSize: "2rem", color: "var(--gold-primary)", fontFamily: "var(--font-serif)", display: "block" }}>
                ₹250 Cr+
              </span>
              <span style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--text-primary)", letterSpacing: "0.1em" }}>
                Active Transacted Wealth
              </span>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
                Across South Mumbai, Gift City, Alibaug, and Vadodara enclaves.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Investment Suite Section */}
      <InvestmentSuite />

      {/* VIP Booking Form */}
      <ConsultationForm prefilledPropertyName={prefilledBookingName} />

      {/* High-End Footer */}
      <footer style={{ background: "#1a1610", borderTop: "3px solid var(--gold-dark)", padding: "5rem 2rem 2.5rem" }}>
        <div className="container-custom" style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "4rem" }} className="footer-grid">
          
          {/* Col 1 */}
          <div>
            <h3 style={{ fontSize: "1.4rem", letterSpacing: "0.15em", marginBottom: "0.4rem", color: "#f5f0e8" }}>SHIVSHANKAR</h3>
            <span style={{ fontSize: "0.7rem", color: "var(--gold-primary)", letterSpacing: "0.35em", textTransform: "uppercase" }}>PROPERTIES</span>
            <p style={{ marginTop: "1.5rem", fontSize: "0.85rem", color: "#9a8f80" }}>
              The definitive luxury real estate advisors in Western India. Specialized brokerage solutions for HNIs, NRIs, and institutional investors seeking high-value residential assets.
            </p>
            <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
              {/* Fake luxury social logos */}
              {["linkedin", "instagram", "facebook"].map((network) => (
                <a key={network} href="#" style={{ color: "var(--gold-muted)", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em" }} className="footer-social-link">
                  {network}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Locations */}
          <div>
            <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "0.95rem", color: "var(--gold-primary)", marginBottom: "1.5rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Locations
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem", fontSize: "0.85rem", color: "#9a8f80" }} className="footer-links">
              <li>South Mumbai (Altamount Rd, Marine Dr)</li>
              <li>Alibaug Coastline</li>
              <li>Pune (Koregaon Park, Kalyani Nagar)</li>
              <li>Lonavala Luxury Enclaves</li>
              <li>GIFT City, Gandhinagar</li>
              <li>Vadodara & Surat (Premium Duplexes)</li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "0.95rem", color: "var(--gold-primary)", marginBottom: "1.5rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Confidentiality
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem", fontSize: "0.85rem", color: "#9a8f80" }} className="footer-links">
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert("NDA forms and private disclosure files will be emailed by your relationship advisor."); }}>Client NDA Agreement</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert("FEMA compliance pathways guidelines are stored in the secure NRI folder."); }}>FEMA / RBI Remittance Guidelines</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert("RERA records are stored under active licensing reference numbers."); }}>RERA Certification Index</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert("Corporate profile brochure is accessible upon concierge registration."); }}>Corporate Profile Kit</a></li>
            </ul>
          </div>

          {/* Col 4: Corporate Office */}
          <div>
            <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "0.95rem", color: "var(--gold-primary)", marginBottom: "1.5rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Private Offices
            </h4>
            <p style={{ fontSize: "0.85rem", color: "#9a8f80", marginBottom: "1rem" }}>
              <strong style={{ color: "#c8b89a" }}>Mumbai Office:</strong><br />
              Nariman Point, Marine Drive, Mumbai, MH - 400021
            </p>
            <p style={{ fontSize: "0.85rem", color: "#9a8f80" }}>
              <strong style={{ color: "#c8b89a" }}>Ahmedabad Office:</strong><br />
              Signature Tower, GIFT City, Gandhinagar, GJ - 382355
            </p>
          </div>

        </div>

        {/* Footer Bottom */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "2rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem" }} className="footer-bottom">
          <span style={{ fontSize: "0.75rem", color: "#9a8f80" }}>
            © {new Date().getFullYear()} SHIVSHANKAR Properties Private Limited. All Rights Reserved.
          </span>
          <span style={{ fontSize: "0.75rem", color: "#9a8f80", textAlign: "right" }} className="footer-disclaimer">
            Disclaimer: All visuals, floorplans and rates represent artistic concepts and benchmark approximations. Listings are pre-filtered and subject to final client-advisor contract executions.
          </span>
        </div>
      </footer>

      {/* Property Details Modal */}
      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          isSaved={savedIds.includes(selectedProperty.id)}
          onToggleSave={handleToggleSave}
          onBookConsultation={handleScrollToBooking}
        />
      )}

      {/* Shortlisted Drawer Panel */}
      <SavedPortfolio
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        savedProperties={savedPropertiesList}
        onRemoveProperty={handleRemoveProperty}
        onViewProperty={(prop) => {
          setDrawerOpen(false);
          setSelectedProperty(prop);
        }}
        onBookAll={(names) => {
          setDrawerOpen(false);
          handleScrollToBooking(names);
        }}
      />

      {/* Embedded CSS rules for global interactive page triggers */}
      <style jsx global>{`
        @keyframes scrollMouse {
          0% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(6px); opacity: 0.5; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes zoomPan {
          0% { transform: scale(1.0); }
          100% { transform: scale(1.08) translate(-1%, -1%); }
        }
        .footer-social-link:hover {
          color: var(--gold-primary) !important;
          text-decoration: underline !important;
        }
        .footer-links a:hover {
          color: var(--gold-primary) !important;
        }
        @media (max-width: 900px) {
          .heritage-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .about-visual-column {
            height: 380px !important;
          }
          .about-visual-column > div:first-child {
            width: 100% !important;
            height: 300px !important;
          }
          .about-visual-column > div:last-child {
            width: 80% !important;
            bottom: 0 !important;
          }
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .brand-hero-title {
            font-size: 2.2rem !important;
          }
          .footer-bottom {
            flex-direction: column !important;
            gap: 1rem !important;
          }
          .footer-disclaimer {
            text-align: left !important;
          }
        }
      `}</style>
    </main>
  );
}
