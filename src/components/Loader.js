
import React from "react";
import "./Loader.css";

export default function Loader({ message = "Preparing your experience..." }) {
  return (
    <div className="wsc-loader-screen" role="status" aria-live="polite">
      <div className="wsc-loader-content">

        <div className="wsc-loader-emblem">
          <div className="wsc-loader-ring wsc-ring-one"></div>
          <div className="wsc-loader-ring wsc-ring-two"></div>
          <div className="wsc-loader-core">
            <span>WS</span>
          </div>
        </div>

        <h1 className="wsc-loader-title">
          WHITE STAR <span>COLLEGE</span>
        </h1>

        <p className="wsc-loader-location">
          NYANGA · ZIMBABWE
        </p>

        <div className="wsc-loader-divider"></div>

        <div className="wsc-loader-animation">
          <div className="wsc-loader-track">
            <div className="wsc-loader-progress"></div>
          </div>
        </div>

        <p className="wsc-loader-message">{message}</p>

        <div className="wsc-loader-footer">
          EXCELLENCE · INNOVATION · INTEGRITY
        </div>

      </div>
    </div>
  );
}
