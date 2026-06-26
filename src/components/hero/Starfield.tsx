// src/components/hero/Starfield.tsx

"use client";

import { motion } from "motion/react";

// Deterministic pseudo-random generator so server and client always
// produce identical output (prevents hydration mismatches).
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function round(value: number, decimals = 3) {
  return Number(value.toFixed(decimals));
}

function generateStars(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const seed = i + 1;
    return {
      id: i,
      x: round(seededRandom(seed * 12.9898) * 100),
      y: round(seededRandom(seed * 78.233) * 100),
      size: round(seededRandom(seed * 37.719) * 1.6 + 0.4),
      baseOpacity: round(seededRandom(seed * 93.989) * 0.4 + 0.3),
      duration: round(seededRandom(seed * 53.21) * 3 + 3, 2),
      delay: round(seededRandom(seed * 21.45) * 4, 2),
      drifts: i % 9 === 0,
    };
  });
}

const STARS = generateStars(120);

export default function Starfield() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {STARS.map((star) =>
          star.drifts ? (
            <motion.circle
              key={star.id}
              cx={star.x}
              cy={star.y}
              r={round(star.size * 0.1)}
              fill="#ffffff"
              initial={{ opacity: star.baseOpacity }}
              animate={{
                opacity: [star.baseOpacity, star.baseOpacity * 0.3, star.baseOpacity],
                cy: [star.y, star.y - 1.5, star.y],
              }}
              transition={{
                duration: star.duration * 4,
                delay: star.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ) : (
            <motion.circle
              key={star.id}
              cx={star.x}
              cy={star.y}
              r={round(star.size * 0.1)}
              fill="#ffffff"
              initial={{ opacity: star.baseOpacity }}
              animate={{ opacity: [star.baseOpacity, star.baseOpacity * 0.25, star.baseOpacity] }}
              transition={{
                duration: star.duration,
                delay: star.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )
        )}
      </svg>
    </div>
  );
}