
import React from "react";

const FeatureCard = ({ icon, title, description }) => {

  return (
    <div className="p-5 bg-cream-100 rounded-xl shadow flex flex-col items-start gap-4">
        <img src={icon} alt={title} className="w-10 h-10" />

      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-gray-400">{description}</p>
    </div>
  );
};

export default FeatureCard;
