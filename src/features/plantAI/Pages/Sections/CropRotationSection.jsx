import React from "react";
import CropRotationSection from "./CropRotationSection.css"

const CropRotationSection = () => {
  return (
    <div className="farming-content-section fade-animation">
      
      <div className="compost-header">
        <div className="compost-header-icon icon-yellow">
          <span>🌾</span>
        </div>
        <div>
          <h2>Crop Rotation</h2>
          <p>
            Prevent soil depletion and break the lifecycle of pests and diseases
            by organizing your garden beds into a 3 or 4-year crop rotation systematically.
          </p>
        </div>
      </div>

      <div className="rotation-grid">

        <div className="compost-stat-card card-yellow">
          <div className="stat-icon">🍅</div>
          <h4 className="title-yellow">1. Heavy Feeders</h4>
          <p className="card-text">
            Tomatoes, Corn, Cabbage, Broccoli.<br />
            Require lots of nitrogen. Plant these where legumes grew previously.
          </p>
        </div>

        <div className="compost-stat-card card-green">
          <div className="stat-icon">🥕</div>
          <h4 className="title-green">2. Light Feeders</h4>
          <p className="card-text">
            Root crops (Carrots, Beets, Onions).<br />
            Require potassium. Plant these after heavy feeders.
          </p>
        </div>

        <div className="compost-stat-card card-blue">
          <div className="stat-icon">🫘</div>
          <h4 className="title-blue">3. Nitrogen Fixers</h4>
          <p className="card-text">
            Peas, Beans, Clover.<br />
            Legumes that add nitrogen back into the soil for next year's heavy feeders.
          </p>
        </div>

      </div>
    </div>
  );
};

export default CropRotationSection;