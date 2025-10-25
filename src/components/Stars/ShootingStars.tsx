"use client";
import React, { useEffect, useState } from "react";

// Stars twinkle, and randomly fall off with a trail, then a new star fades in at a new position
export function ShootingStars() {
  const [stars, setStars] = useState(
    Array.from({ length: 16 }).map((_, i) => ({
      id: i,
      left: Math.random() * 98,
      top: Math.random() * 98,
      falling: false,
      fadeIn: false,
      key: Math.random(),
    }))
  );

  useEffect(() => {
    let timeouts: NodeJS.Timeout[] = [];
    function triggerFall(i: number) {
      setStars((prev) =>
        prev.map((s, idx) =>
          idx === i ? { ...s, falling: true, fadeIn: false } : s
        )
      );
      // After trail, fade in again at new position
      timeouts.push(
        setTimeout(() => {
          setStars((prev) =>
            prev.map((s, idx) =>
              idx === i
                ? {
                    ...s,
                    falling: false,
                    fadeIn: true,
                    left: Math.random() * 98,
                    top: Math.random() * 98,
                    key: Math.random(),
                  }
                : s
            )
          );
        }, 1200)
      );
    }
    // Randomly trigger falling stars
    stars.forEach((star, i) => {
      const randomDelay = Math.random() * 8000 + 2000;
      timeouts.push(
        setTimeout(function loop() {
          triggerFall(i);
          timeouts.push(setTimeout(loop, Math.random() * 10000 + 4000));
        }, randomDelay)
      );
    });
    return () => timeouts.forEach(clearTimeout);
    // eslint-disable-next-line
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      {stars.map((star) => (
        <span
          key={star.key}
          className={`absolute block rounded-full bg-white ${
            star.falling
              ? "w-1 h-1 opacity-0 animate-none"
              : star.fadeIn
              ? "w-1 h-1 opacity-0 animate-star-fade-in"
              : "w-1 h-1 opacity-100 animate-twinkle"
          }`}
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            transition: "opacity 0.5s",
            animationDelay: star.fadeIn ? "0.2s" : undefined,
          }}
        >
          {/* Trail when falling */}
          {star.falling && (
            <span
              className="block absolute w-32 h-0.5 bg-gradient-to-r from-white via-blue-200 to-transparent opacity-90 animate-shooting-star-trail"
              style={{
                left: 0,
                top: 0,
                filter: "blur(1px)",
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
}

export function StarField() {
  const stars = Array.from({ length: 100 }).map((_, i) => {
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const size = Math.random() * 2 + 1;
    const duration = Math.random() * 4 + 2;
    const delay = Math.random() * 10;
    return (
      <div
        key={i}
        className="absolute rounded-full bg-white opacity-80 animate-twinkle"
        style={{
          left: `${left}%`,
          top: `${top}%`,
          width: `${size}px`,
          height: `${size}px`,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        }}
      />
    );
  });
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">{stars}</div>
  );
}
