import React from "react";

const SoilHealthSection = () => {
  return (
    <div className="farming-content-section" style={{ animation: "fadeSlideUp 0.4s ease-out" }}>
      <div className="compost-header">
        <div className="compost-header-icon" style={{ background: "#8d6e63" }}>
          <span>🌱</span>
        </div>
        <div>
          <h2>Soil Health & Fertility</h2>
          <p>Healthy soil is the foundation of a thriving garden. Learn how to test, amend, and maintain the perfect environment for your plants' roots.</p>
        </div>
      </div>

      <div className="compost-stats-row">
        {[
          { icon: "🧪", value: "pH Levels", label: "Know your acidity" },
          { icon: "🪱", value: "Microbes", label: "Living soil network" },
          { icon: "🍂", value: "Organic", label: "Matter retention" },
          { icon: "💧", value: "Drainage", label: "Water capacity" },
        ].map((s, i) => (
          <div key={i} className="compost-stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem", marginBottom: "2rem" }}>
        
        <div className="compost-method-card expanded" style={{ cursor: "default" }}>
          <div className="compost-card-body" style={{ borderTop: "none" }}>
            <h3 style={{ fontSize: "1.2rem", color: "#4e342e", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <i className="fas fa-vial"></i> Testing Your Soil
            </h3>
            <p style={{ fontSize: "0.9rem", color: "#5d4037", marginBottom: "1rem", lineHeight: "1.5" }}>
              Before amending, you must know what you have. You can use standard store-bought kits to test for N-P-K (Nitrogen, Phosphorus, Potassium) and pH.
            </p>
            <ol className="compost-step-list">
              <li><span className="step-num">1</span> <span>Dig 4-6 inches deep in multiple spots.</span></li>
              <li><span className="step-num">2</span> <span>Mix the samples together in a clean bucket.</span></li>
              <li><span className="step-num">3</span> <span>Let it dry and remove debris.</span></li>
              <li><span className="step-num">4</span> <span>Follow your kit's instructions for testing.</span></li>
            </ol>
          </div>
        </div>

        <div className="compost-method-card expanded" style={{ cursor: "default" }}>
          <div className="compost-card-body" style={{ borderTop: "none" }}>
            <h3 style={{ fontSize: "1.2rem", color: "#4e342e", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <i className="fas fa-leaf"></i> Common Amendments
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <div style={{ background: "#f1f8e9", padding: "0.8rem", borderRadius: "0.8rem" }}>
                <strong>Lime:</strong> <span style={{ fontSize: "0.85rem", color: "#33691e" }}>Raises soil pH (makes it less acidic).</span>
              </div>
              <div style={{ background: "#fff8e1", padding: "0.8rem", borderRadius: "0.8rem" }}>
                <strong>Sulfur:</strong> <span style={{ fontSize: "0.85rem", color: "#f57f17" }}>Lowers soil pH (makes it more acidic).</span>
              </div>
              <div style={{ background: "#efebe9", padding: "0.8rem", borderRadius: "0.8rem" }}>
                <strong>Compost:</strong> <span style={{ fontSize: "0.85rem", color: "#4e342e" }}>Improves structure, adds organic matter for drainage and water retention.</span>
              </div>
              <div style={{ background: "#e3f2fd", padding: "0.8rem", borderRadius: "0.8rem" }}>
                <strong>Perlite/Sand:</strong> <span style={{ fontSize: "0.85rem", color: "#0277bd" }}>Improves drainage for heavy clay soils.</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="compost-tip-box" style={{ background: "#eefeeb", borderColor: "#a3d9a5" }}>
        <i className="fas fa-check-circle" style={{ color: "#2b5e3b" }}></i>
        <span style={{ color: "#1a3a20" }}><strong>Pro Tip:</strong> Don't work your soil when it's wet! Tilling or digging soaking wet soil destroys its structure and leads to compaction.</span>
      </div>
    </div>
  );
};

export default SoilHealthSection;
