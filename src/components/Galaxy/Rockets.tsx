"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

// Helper to generate a random bezier path keyframes string
function randomRocketKeyframes(name: string) {
  // Start off-screen bottom left, end off-screen top right
  const x1 = Math.random() * 30 + 10; // 10vw to 40vw
  const y1 = Math.random() * 40 + 10; // 10vh to 50vh
  const x2 = Math.random() * 40 + 40; // 40vw to 80vw
  const y2 = Math.random() * 60 - 40; // -40vh to 20vh
  const x3 = 110; // end at 110vw
  const y3 = -130; // end at -130vh
  return `@keyframes ${name} {
    0% {
      opacity: 1;
      transform: translate(-60px, 0) scale(1) rotate(-10deg);
    }
    30% {
      transform: translate(${x1}vw, -${y1}vh) scale(1.1) rotate(10deg);
    }
    60% {
      transform: translate(${x2}vw, -${y2}vh) scale(1.2) rotate(-20deg);
    }
    100% {
      opacity: 1;
      transform: translate(${x3}vw, ${y3}vh) scale(1.3) rotate(20deg);
    }
  }`;
}

import { useRef } from "react";

export function Rockets() {
  const [rocketKey, setRocketKey] = useState(0);
  const [showRocket, setShowRocket] = useState(true);
  const [animName, setAnimName] = useState("rocket-fly-random-0");
  const [duration, setDuration] = useState(7000);
  const styleTagRef = useRef<HTMLStyleElement | null>(null);
  const size = 48;

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (showRocket) {
      // Generate a new random path and animation name
      const newAnimName = `rocket-fly-random-${rocketKey}`;
      const newDuration = Math.floor(Math.random() * 4000) + 7000; // 7s-11s
      setAnimName(newAnimName);
      setDuration(newDuration);
      // Inject keyframes into a style tag
      if (styleTagRef.current) {
        styleTagRef.current.remove();
      }
      const styleTag = document.createElement("style");
      styleTag.innerHTML = randomRocketKeyframes(newAnimName);
      document.head.appendChild(styleTag);
      styleTagRef.current = styleTag;

      timeout = setTimeout(() => {
        setShowRocket(false);
        setTimeout(() => {
          setRocketKey((k) => k + 1);
          setShowRocket(true);
        }, 10000); // 10s gap after rocket disappears
      }, newDuration);
    }
    return () => {
      if (styleTagRef.current) styleTagRef.current.remove();
      clearTimeout(timeout);
    };
    // eslint-disable-next-line
  }, [showRocket, rocketKey]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {showRocket && (
        <span
          key={rocketKey}
          className={`absolute`}
          style={{
            left: `-60px`,
            bottom: -60,
            width: `${size}px`,
            height: `${size * 1.5}px`,
            pointerEvents: "none",
            animation: `${animName} ${duration}ms linear forwards`,
          }}
        >
          <Image
            src="/rocket.png"
            alt="Rocket"
            width={size}
            height={size * 1.5}
            className="drop-shadow-lg"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              filter: "brightness(1.2) drop-shadow(0 0 8px #fff)",
            }}
            draggable={false}
            priority={false}
          />
          {/* Rocket trail effect */}
          <span
            className="absolute left-1/2 -translate-x-1/2 bottom-0 w-4 h-12 bg-gradient-to-b from-yellow-300 via-orange-500 to-transparent opacity-70 blur-sm animate-rocket-trail"
            style={{ zIndex: -1 }}
          />
        </span>
      )}
    </div>
  );
}
