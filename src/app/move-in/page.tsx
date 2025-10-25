"use client";
import React, { useState } from "react";
import Image from "next/image";
import MoveInRocketOverlay from "./MoveInRocketOverlay";
import "../../components/Galaxy/SolarSystemTimeline.css";

export default function MoveInPage() {
  const [showHeart, setShowHeart] = useState(false);
  const [heartGrow, setHeartGrow] = useState(false);

  const handleRocketClick = () => {
    setShowHeart(true);
    setTimeout(() => setHeartGrow(true), 100);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        minWidth: "100vw",
        background:
          "#000 url(\"data:image/svg+xml;utf8,<svg width='340' height='340' xmlns='http://www.w3.org/2000/svg'><circle cx='20' cy='30' r='1.5' fill='white'/><circle cx='100' cy='80' r='1' fill='white'/><circle cx='200' cy='200' r='1.2' fill='white'/><circle cx='300' cy='50' r='1.3' fill='white'/><circle cx='250' cy='300' r='1.1' fill='white'/><circle cx='50' cy='250' r='1.4' fill='white'/></svg>\") repeat",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <MoveInRocketOverlay
        onRocketClick={handleRocketClick}
        disabled={showHeart}
      />
      {!showHeart && (
        <>
          <h1
            style={{
              color: "#fff",
              fontSize: 36,
              fontWeight: "bold",
              textAlign: "center",
              marginBottom: 12,
              letterSpacing: 2,
              textShadow: "0 0 2px #fff",
              filter: "none",
              zIndex: 20,
              position: "relative",
            }}
          >
            Will you move in with me baby?
          </h1>
          <div
            style={{
              color: "#fff",
              fontSize: 15,
              textAlign: "center",
              marginBottom: 32,
              fontWeight: 500,
              textShadow: "none",
              opacity: 0.85,
            }}
          >
            click on the flying rocket if yes
          </div>
        </>
      )}
      {showHeart && (
        <Image
          src="/heart.png"
          alt="Heart"
          width={200}
          height={200}
          style={{
            position: "fixed",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) scale(${heartGrow ? 1 : 0.1})`,
            transition: heartGrow
              ? "transform 1.2s cubic-bezier(.2,2,.6,1), filter 0.7s"
              : "none",
            filter:
              "drop-shadow(0 0 32px #fff) drop-shadow(0 0 64px #f0f) drop-shadow(0 0 16px #fff)",
            zIndex: 100,
            animation: heartGrow
              ? "heart-grow-infinite 2.5s 1.2s linear forwards"
              : "none",
            pointerEvents: "none",
          }}
          priority={true}
        />
      )}
      <style>{`
        @keyframes heart-grow-infinite {
          0% { transform: translate(-50%, -50%) scale(1); }
          100% { transform: translate(-50%, -50%) scale(100); }
        }
      `}</style>
    </div>
  );
}
