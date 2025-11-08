import React from "react";

function FeatureCard({ image, title }) {
  return (
    <div className="feature-card">
      <img src={image} alt={title} className="feature-img" />
      <h3>{title}</h3>
    </div>
  );
}

export default FeatureCard;
