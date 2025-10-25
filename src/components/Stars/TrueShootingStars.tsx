"use client";
import React, { useEffect, useRef, useState } from "react";

type Shooter = {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
};

// True shooting stars: streaks that animate from random start to random end
export function TrueShootingStars() {
  const [shooters, setShooters] = useState<Shooter[]>([]);
  const shooterId = useRef(0);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    function launch() {
      // Random position anywhere on the screen
      const startX = Math.random() * 95; // 0vw to 95vw
      const startY = Math.random() * 95; // 0vh to 95vh
      // Calculate end point 25px away at 45deg (top left to bottom right)
      const angle = 45;
      const lengthPx = 25;
      const rad = (angle * Math.PI) / 180;
      const pxToVw = 100 / window.innerWidth;
      const pxToVh = 100 / window.innerHeight;
      const dx = Math.cos(rad) * lengthPx * pxToVw;
      const dy = Math.sin(rad) * lengthPx * pxToVh;
      const endX = startX + dx;
      const endY = startY + dy;
      const id = shooterId.current++;
      setShooters((prev) => [
        ...prev,
        {
          id,
          startX,
          startY,
          endX,
          endY,
        },
      ]);
      timeout = setTimeout(launch, Math.random() * 2400 + 800); // 0.8-3.2s
    }
    if (typeof window !== "undefined") {
      launch();
    }
    return () => clearTimeout(timeout);
  }, []);

  // Remove shooting star after animation
  useEffect(() => {
    if (!shooters.length) return;
    const timeout = setTimeout(() => {
      setShooters((prev) => prev.slice(1));
    }, 1200);
    return () => clearTimeout(timeout);
  }, [shooters]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {shooters.map((s) => {
        // Always 25px long, animation handles diagonal and rotation
        const widthVw = (25 / window.innerWidth) * 100;
        return (
          <span
            key={s.id}
            className="absolute block h-0.5 bg-gradient-to-r from-white via-blue-200 to-transparent opacity-90 animate-true-shooting-star"
            style={{
              left: `${s.startX}vw`,
              top: `${s.startY}vh`,
              width: `${widthVw}vw`,
              filter: "blur(0.5px)",
              pointerEvents: "none",
            }}
          />
        );
      })}
    </div>
  );
}
