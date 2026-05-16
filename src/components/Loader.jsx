import React, { useEffect, useState } from "react";

export default function Loader() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + Math.random() * 18;
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader">
      <div className="loader-bg-grid" />
      <div className="loader-content">
        <div className="loader-logo">
          <img src="/assets/images/logos/logo.png" alt="" width={100} />
        </div>
        <div className="loader-name">
          <span className="loader-m">M</span>
          <span className="loader-rest">ehens</span>
        </div>
        <div className="loader-tech">Technology Limited</div>
        <div className="loader-bar-wrap">
          <div
            className="loader-bar"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <div className="loader-percent">
          {Math.min(Math.floor(progress), 100)}%
        </div>
      </div>
    </div>
  );
}
