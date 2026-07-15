import React, { useEffect, useState } from "react";
import "./Loader.css";

const Loader = ({ onFinish }) => {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHide(true);

      setTimeout(() => {
        onFinish();
      }, 60);
    }, 250);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`loader ${hide ? "loader-hide" : ""}`}>
      <div className="loader-content">
        <h1 className="loader-logo">
          Kiran<span>.</span>
        </h1>

        <div className="spinner"></div>

        <p>Loading Portfolio...</p>
      </div>
    </div>
  );
};

export default Loader;