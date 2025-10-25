"use client";
import React, { useState } from "react";
import Image from "next/image";
import "./SolarSystemTimeline.css";

const popupTexts: Record<string, string> = {
  Neptune: `Every time I see a sunflower, it reminds me of you; you’re the light I lean toward`,
  Uranus: `When you say you love me, this is what I feel inside my heart`,
  Saturn: `I would like to be the reason you look down at your phone and smile at these stupid flowers I draw for you. Then walk into a pole.`,
  Jupiter: `I want to stare at the stars with you and make up silly constellations that look like us.`,
  Mars: `My love for you is bigger than this entire solar system and beyond.`,
  Earth: `I love you like the moon loves the earth, endlessly and without condition. Click at the moon at last Kyoodie ❤️`,
  Venus: `They say venus is the brightest planet, but to me, you outshine them all.`,
  Mercury: `The 9 days with you felt like a beautiful orbit around happiness.`,
  Sun: `I want this forever with you.`,
  Moon: `My pretty little bald moon`,
};

export function SolarSystemTimeline() {
  // Customize planet sizes here (in px)
  const planetSizes: Record<string, { width: number; height: number }> = {
    Mercury: { width: 40, height: 40 },
    Venus: { width: 60, height: 60 },
    Earth: { width: 64, height: 64 },
    Mars: { width: 70, height: 70 },
    Jupiter: { width: 110, height: 110 },
    Saturn: { width: 150, height: 150 },
    Uranus: { width: 70, height: 70 },
    Neptune: { width: 68, height: 68 },
  };
  // Add this for sun size control
  const sunSize = { width: 150, height: 150 };

  // Path and planet layout variables
  const planetCount = 8;
  const pathWidth = 1200;
  const pathHeight = 600;
  const pxShift = 60 / pathWidth;
  const minX = 0.04 - pxShift,
    maxX = 0.86 - pxShift;

  // Calculate planet positions
  const planetSpots = Array.from({ length: planetCount }, (_, i) => {
    const t = i / (planetCount - 1);
    return {
      x: minX + (maxX - minX) * t,
      y: 0.88 + (0.18 - 0.88) * t,
    };
  }).reverse();

  // Sun position
  const sunSpot = { x: 0.98, y: 0.12 };

  // Planets array
  const planets = [
    {
      name: "Mercury",
      className: "planet-img-only planet-mercury-img",
      detail: (
        <Image
          src="/mercury.png"
          alt="Mercury"
          width={planetSizes.Mercury.width}
          height={planetSizes.Mercury.height}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
          priority={false}
        />
      ),
    },
    {
      name: "Venus",
      className: "planet-img-only planet-venus-img",
      detail: (
        <Image
          src="/venus.png"
          alt="Venus"
          width={planetSizes.Venus.width}
          height={planetSizes.Venus.height}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
          priority={false}
        />
      ),
    },
    {
      name: "Earth",
      className: "planet-img-only planet-earth-img",
      detail: (
        <Image
          src="/earth.png"
          alt="Earth"
          width={planetSizes.Earth.width}
          height={planetSizes.Earth.height}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
          priority={false}
        />
      ),
    },
    {
      name: "Mars",
      className: "planet-img-only planet-mars-img",
      detail: (
        <Image
          src="/mars.png"
          alt="Mars"
          width={planetSizes.Mars.width}
          height={planetSizes.Mars.height}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
          priority={false}
        />
      ),
    },
    {
      name: "Jupiter",
      className: "planet-img-only planet-jupiter-img",
      detail: (
        <Image
          src="/jupiter.png"
          alt="Jupiter"
          width={planetSizes.Jupiter.width}
          height={planetSizes.Jupiter.height}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
          priority={false}
        />
      ),
    },
    {
      name: "Saturn",
      className: "planet-img-only planet-saturn-img",
      detail: (
        <Image
          src="/saturn.png"
          alt="Saturn"
          width={planetSizes.Saturn.width}
          height={planetSizes.Saturn.height}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
          priority={false}
        />
      ),
    },
    {
      name: "Uranus",
      className: "planet-img-only planet-uranus-img",
      detail: (
        <Image
          src="/uranus.png"
          alt="Uranus"
          width={planetSizes.Uranus.width}
          height={planetSizes.Uranus.height}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
          priority={false}
        />
      ),
    },
    {
      name: "Neptune",
      className: "planet-img-only planet-neptune-img",
      detail: (
        <Image
          src="/neptune.png"
          alt="Neptune"
          width={planetSizes.Neptune.width}
          height={planetSizes.Neptune.height}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
          priority={false}
        />
      ),
    },
  ];

  const [selected, setSelected] = useState<null | {
    name: string;
    type: "planet" | "moon" | "sun";
  }>(null);

  // Helper to get animation class for popup
  function getPopupAnimation(name: string, type: "planet" | "moon" | "sun") {
    if (type === "sun") return "popup-anim-sun";
    if (type === "moon") return "popup-anim-moon";
    // Each planet gets a unique class
    return `popup-anim-${name.toLowerCase()}`;
  }

  return (
    <div
      className="solar-timeline-root"
      style={{
        position: "relative",
        width: pathWidth,
        height: pathHeight,
        margin: "0 auto",
      }}
    >
      {/* Tilted planets and line */}
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          left: 0,
          top: 0,
          transform: "rotate(5deg)",
          transformOrigin: "60% 80%",
        }}
      >
        {/* Planets at visually spaced points */}
        {planetSpots.map((spot, i) => {
          const planet = planets[i];
          const size = planetSizes[planet.name];
          const isEarth = planet.name === "Earth";
          return (
            <React.Fragment key={planet?.name}>
              <div
                className={`solar-timeline-planet ${planet?.className}`}
                style={{
                  left: `calc(${spot.x * pathWidth}px - ${size.width / 2}px)`,
                  top: `calc(${spot.y * pathHeight}px - ${size.height / 2}px)`,
                  width: size.width,
                  height: size.height,
                  position: "absolute",
                  zIndex: 2,
                  animation: "planet-rotate-slow 32s linear infinite",
                  background: "none",
                  boxShadow: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
                onClick={() =>
                  setSelected({ name: planet.name, type: "planet" })
                }
              >
                {planet.detail}
                {/* Only render the moon for Earth */}
                {isEarth && (
                  <div
                    className="moon-orbit-container"
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      width: size.width, // keep same as planet for centering
                      height: size.height,
                      pointerEvents: "none",
                    }}
                  >
                    <div
                      className="moon-orbit-animation"
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "80px", // moderate orbit diameter
                        height: "80px",
                        marginLeft: "-40px",
                        marginTop: "-40px",
                        pointerEvents: "none",
                        animation: "moon-revolve 7s linear infinite",
                      }}
                    >
                      <div
                        className="moon-spin"
                        style={{
                          position: "absolute",
                          left: "100%",
                          top: "50%",
                          width: "15px",
                          height: "15px",
                          marginLeft: "-7.5px",
                          marginTop: "-7.5px",
                          pointerEvents: "auto",
                          animation: "moon-spin 2.4s linear infinite",
                          cursor: "pointer",
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelected({ name: "Moon", type: "moon" });
                        }}
                      >
                        <Image
                          src="/moon.png"
                          alt="Moon"
                          width={15}
                          height={15}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                            borderRadius: "50%",
                          }}
                          priority={false}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </React.Fragment>
          );
        })}
      </div>
      {/* Sun at the end (not tilted) */}
      <Image
        src="/sun.png"
        alt="Sun"
        width={sunSize.width}
        height={sunSize.height}
        style={{
          position: "absolute",
          left: `calc(${sunSpot.x * pathWidth}px - ${sunSize.width / 2}px)`,
          top: `calc(${sunSpot.y * pathHeight}px - ${sunSize.height / 2}px)`,
          width: `${sunSize.width}px`,
          height: `${sunSize.height}px`,
          objectFit: "contain",
          zIndex: 2,
          pointerEvents: "auto",
          background: "none",
          cursor: "pointer",
        }}
        priority={false}
        onClick={() => setSelected({ name: "Sun", type: "sun" })}
      />
      {/* Popup/modal for selected object */}
      {selected && (
        <div
          className={`solar-popup ${getPopupAnimation(
            selected.name,
            selected.type
          )}`}
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0,0,0,0.3)",
            pointerEvents: "auto",
          }}
          onClick={() => setSelected(null)}
        >
          <div
            className="solar-popup-content"
            style={{
              background:
                "#000 url(\"data:image/svg+xml;utf8,<svg width='340' height='340' xmlns='http://www.w3.org/2000/svg'><circle cx='20' cy='30' r='1.5' fill='white'/><circle cx='100' cy='80' r='1' fill='white'/><circle cx='200' cy='200' r='1.2' fill='white'/><circle cx='300' cy='50' r='1.3' fill='white'/><circle cx='250' cy='300' r='1.1' fill='white'/><circle cx='50' cy='250' r='1.4' fill='white'/></svg>\") repeat",
              borderRadius: 16,
              boxShadow: "0 0 32px 8px #fff8, 0 8px 32px #000a",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "auto",
              padding: 32,
              width: 340,
              maxWidth: "90vw",
              maxHeight: "90vh",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Show the correct JPEG for each popup */}
            {(() => {
              // Neptune to Mercury: 1-8, Sun: 9, Moon: 10
              const planetOrder = [
                "Neptune",
                "Uranus",
                "Saturn",
                "Jupiter",
                "Mars",
                "Earth",
                "Venus",
                "Mercury",
              ];
              let imgNum = 1;
              if (selected.type === "planet") {
                imgNum = planetOrder.indexOf(selected.name) + 1;
              } else if (selected.type === "sun") {
                imgNum = 9;
              } else if (selected.type === "moon") {
                imgNum = 10;
              }
              return (
                <Image
                  src={`/${imgNum}.jpeg`}
                  alt={selected.name}
                  width={300}
                  height={300}
                  style={{
                    width: "100%",
                    height: "auto",
                    maxHeight: "40vh",
                    objectFit: "contain",
                    display: "block",
                    border: "3px solid #fff",
                    borderRadius: 12,
                    boxShadow: "0 0 16px 2px #fff7",
                  }}
                  priority={false}
                />
              );
            })()}
            {/* Space-inspired button for Sun popup */}
            {selected.type === "sun" && (
              <button
                className="space-sun-btn"
                style={{
                  margin: "20px auto 0 auto",

                  background: "#000",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: 10,
                  border: "none",
                  borderRadius: 32,
                  cursor: "pointer",
                  letterSpacing: 1,
                  textShadow: "0 0 8px #fff, 0 0 2px #fff",
                  transition: "transform 0.2s cubic-bezier(.4,2,.6,1)",
                  outline: "none",
                  display: "block",
                }}
                onClick={() => {
                  window.location.href = "/move-in";
                }}
              >
                Click here if you love me lol
              </button>
            )}
            <div
              style={{
                marginTop: 24,
                width: "100%",
                maxWidth: "100%",
                height: 120,
                overflowY: "auto",
                overflowX: "hidden",
                fontSize: 15,
                color: "#fff",
                textAlign: "center",
                fontWeight: "bold",
                boxSizing: "border-box",
              }}
            >
              {popupTexts[selected.name] ||
                `Description goes here for ${selected.name}.`}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
