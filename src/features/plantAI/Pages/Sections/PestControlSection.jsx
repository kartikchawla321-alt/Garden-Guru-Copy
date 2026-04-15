import React from "react";

const PestControlSection = () => {
  return (
    <div className="farming-content-section" style={{ animation: "fadeSlideUp 0.4s ease-out" }}>
      <div className="compost-header">
        <div className="compost-header-icon" style={{ background: "#e53935" }}>
          <span>🐛</span>
        </div>
        <div>
          <h2>Integrated Pest Management (IPM)</h2>
          <p>Don't reach for chemicals first. Use a balanced ecosystem approach to manage garden pests organically and effectively.</p>
        </div>
      </div>

      <div style={{ background: "white", padding: "1.5rem", borderRadius: "1.2rem", boxShadow: "var(--shadow-sm)", border: "1px solid #ffebee", marginBottom: "2rem" }}>
        <h3 style={{ color: "#d32f2f", marginBottom: "1rem" }}>Organic Methods</h3>
        <ul style={{ paddingLeft: "1.2rem", color: "#424242", lineHeight: "1.8", fontSize: "0.9rem" }}>
          <li><strong>Physical Barriers:</strong> Use floating row covers to keep insects off vulnerable crops like cabbage and broccoli.</li>
          <li><strong>Companion Planting:</strong> Marigolds repel nematodes; basil repels tomato hornworms. (Check the Companions tab!)</li>
          <li><strong>Beneficial Insects:</strong> Ladybugs eat aphids. Plant dill and fennel to attract beneficial wasps that hunt caterpillars.</li>
          <li><strong>Neem Oil:</strong> A natural, organic spray that disrupts the life cycle of pests without harming most beneficial insects (spray at dusk).</li>
          <li><strong>Hand-picking:</strong> For larger pests like beetles and hornworms, early morning hand-picking is highly effective in small gardens.</li>
        </ul>
      </div>
    </div>
  );
};

export default PestControlSection;
