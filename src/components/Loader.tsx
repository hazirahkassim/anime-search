import React from "react";
import "./Loader.css";

const Loader: React.FC = () => {
  return (
    <div style={{ display: "flex", justifyContent: "center", margin: "2rem 0" }}>
      <div className="loader"></div>
    </div>
  );
};

export default Loader;
