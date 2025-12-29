import React from "react";
import "./Shimmer.css";

const Shimmer = () => {
  return (
    <div className="shimmer-wrapper">
      {[...Array(3)].map((_, i) => (
        <div className="shimmer-card" key={i} />
      ))}
    </div>
  );
};

export default Shimmer;
