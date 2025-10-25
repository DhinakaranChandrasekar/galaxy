"use client";
import React from "react";
import "./SolarSystem.css";

const planets = [
  { name: "Mercury", size: 16, color: "#b1b1b1", orbit: 60, duration: 12 },
  { name: "Venus", size: 24, color: "#e6c97b", orbit: 90, duration: 18 },
  { name: "Earth", size: 28, color: "#4e8cff", orbit: 120, duration: 24 },
  { name: "Mars", size: 22, color: "#e07b4e", orbit: 150, duration: 30 },
  { name: "Jupiter", size: 48, color: "#e3cba6", orbit: 190, duration: 40 },
  {
    name: "Saturn",
    size: 42,
    color: "#e8e0b1",
    orbit: 230,
    duration: 48,
    hasRing: true,
  },
  { name: "Uranus", size: 32, color: "#b1e0e8", orbit: 270, duration: 56 },
  { name: "Neptune", size: 32, color: "#4e6be0", orbit: 310, duration: 64 },
];

export function SolarSystem() {
  return (
    <div className="solar-system-container">
      <div className="sun" />
      {planets.map((planet, i) => (
        <div
          key={planet.name}
          className="orbit"
          style={{
            width: `${planet.orbit * 2}px`,
            height: `${planet.orbit * 2}px`,
            animationDuration: `${planet.duration}s`,
          }}
        >
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <div
              className={`planet planet-${planet.name.toLowerCase()}`}
              style={{
                width: `${planet.size}px`,
                height: `${planet.size}px`,
                background: planet.color,
                boxShadow: `0 0 12px 3px ${planet.color}`,
              }}
            >
              {/* Saturn's ring */}
              {planet.hasRing && <span className="saturn-ring" />}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
