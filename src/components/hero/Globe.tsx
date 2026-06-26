// src/components/hero/Globe.tsx

"use client";

import { motion } from "motion/react";

// Deterministic "city light" dot positions on the dark side of the globe
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateLights(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const seed = i + 1;
    return {
      id: i,
      x: Number((seededRandom(seed * 17.31) * 70 + 15).toFixed(2)),
      y: Number((seededRandom(seed * 41.7) * 40 + 30).toFixed(2)),
      size: Number((seededRandom(seed * 9.13) * 1.2 + 0.5).toFixed(2)),
    };
  });
}

const LIGHTS = generateLights(18);

export default function Globe() {
  return (
    <motion.div
      className="absolute left-1/2 -translate-x-1/2 top-[68%] w-[420px] h-[420px] md:w-[560px] md:h-[560px] pointer-events-none"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Atmospheric glow */}
      <div
        className="absolute inset-[-30px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(120,150,210,0.18) 0%, rgba(120,150,210,0.06) 45%, rgba(120,150,210,0) 70%)",
        }}
      />

      {/* Rotating sphere body */}
      <motion.div
        className="absolute inset-0 rounded-full overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 32% 35%, #3a4250 0%, #1c2128 30%, #0a0d12 55%, #05060a 75%)",
          boxShadow: "inset -40px -20px 80px rgba(0,0,0,0.6), inset 20px 10px 60px rgba(140,160,200,0.15)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      >
        {/* City lights on the dark side */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          {LIGHTS.map((light) => (
            <circle
              key={light.id}
              cx={light.x}
              cy={light.y}
              r={light.size * 0.15}
              fill="#ffd98a"
              opacity={0.5}
            />
          ))}
        </svg>
      </motion.div>

      {/* Terminator line / day-night soft shading, stays fixed (not rotating) */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "linear-gradient(115deg, rgba(180,195,225,0.12) 0%, rgba(180,195,225,0) 35%)",
        }}
      />

      {/* Rim light */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          boxShadow: "0 0 60px 10px rgba(160,180,220,0.12)",
          border: "1px solid rgba(180,195,220,0.15)",
        }}
      />
    </motion.div>
  );
}