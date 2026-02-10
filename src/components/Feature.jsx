import React from "react";
import "./Feature.css";

const Feature = ({weatherData}) => {
  return (
    <div className="feature-container">
      <div className="feature-card">
        <span className="icon">💧</span>
        <p className="label">Humidity</p>
        <h3 className="value"> {weatherData?.main?.humidity ?? "--"} %</h3>
      </div>

      <div className="feature-card">
        <span className="icon">🌡️</span>
        <p className="label">Feels Like</p>
        <h3 className="value"> {weatherData?.main?.feels_like ?? "--"} °C</h3>
      </div>

      <div className="feature-card">
        <span className="icon">💨</span>
        <p className="label">Wind</p>
        <h3 className="value"> {weatherData?.wind?.speed ?? "--"} km/h</h3>
      </div>
    </div>
  );
};

export default Feature;