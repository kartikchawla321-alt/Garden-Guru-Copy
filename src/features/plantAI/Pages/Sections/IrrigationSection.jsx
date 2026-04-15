import React from "react";

const IrrigationSection = () => {
  return (
    <div className="farming-content-section" style={{ animation: "fadeSlideUp 0.4s ease-out" }}>
      <div className="compost-header">
        <div className="compost-header-icon" style={{ background: "#1e88e5" }}>
          <span>💧</span>
        </div>
        <div>
          <h2>Irrigation & Water Management</h2>
          <p>Efficient watering is crucial for plant health and conserving resources. Deliver water directly to the roots where it's needed most.</p>
        </div>
      </div>

      <div className="compost-stats-row">
        {[
          { icon: "🚿", value: "Drip Systems", label: "90% efficiency" },
          { icon: "⏰", value: "Timing", label: "Morning is best" },
          { icon: "🌡️", value: "Evaporation", label: "Mulch to prevent" },
          { icon: "🌧️", value: "Rainwater", label: "Free & natural" },
        ].map((s, i) => (
          <div key={i} className="compost-stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value" style={{ color: "#1976d2" }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", marginBottom: "2rem" }}>
        
        <div className="farming-overview-card" style={{ textAlign: "left", cursor: "default" }}>
          <h3 style={{ color: "#1565c0", fontSize: "1.1rem", marginBottom: "0.5rem" }}><i className="fas fa-grip-lines"></i> Drip Irrigation</h3>
          <p style={{ fontSize: "0.85rem", color: "#455a64" }}>Slowly drips water directly to the base of plants. Highly efficient, reduces weed growth by not watering empty soil, and prevents foliar diseases by keeping leaves dry.</p>
        </div>

        <div className="farming-overview-card" style={{ textAlign: "left", cursor: "default" }}>
          <h3 style={{ color: "#0288d1", fontSize: "1.1rem", marginBottom: "0.5rem" }}><i className="fas fa-water"></i> Soaker Hoses</h3>
          <p style={{ fontSize: "0.85rem", color: "#455a64" }}>Porous hoses that sweat water along their entire length. Excellent for densely planted beds or long rows of vegetables. Best placed under a layer of mulch.</p>
        </div>

        <div className="farming-overview-card" style={{ textAlign: "left", cursor: "default" }}>
          <h3 style={{ color: "#0097a7", fontSize: "1.1rem", marginBottom: "0.5rem" }}><i className="fas fa-cloud-rain"></i> Overhead Sprinklers</h3>
          <p style={{ fontSize: "0.85rem", color: "#455a64" }}>Simulate rainfall. Good for large lawns or massive farm plots, but less efficient due to evaporation and can cause fungal diseases if used late in the evening.</p>
        </div>

      </div>

      <div className="compost-tip-box" style={{ background: "#e3f2fd", borderColor: "#90caf9" }}>
        <i className="fas fa-info-circle" style={{ color: "#1976d2" }}></i>
        <span style={{ color: "#0d47a1" }}><strong>Watering Rule of Thumb:</strong> It's much better to water deeply and infrequently than shallowly and often. Deep watering encourages roots to grow further down, making plants more drought-resistant.</span>
      </div>
    </div>
  );
};

export default IrrigationSection;
