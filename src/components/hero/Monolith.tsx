// src/components/hero/Monolith.tsx

"use client";

import { motion } from "motion/react";

export default function Monolith() {
  return (
    <motion.div
      className="relative flex flex-col items-center pointer-events-none select-none"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* The "I" monolith mark, with a slow breathing glow pulse */}
      <motion.div
        className="relative z-10 text-[6rem] md:text-[7.5rem] font-normal leading-none"
        style={{
          fontFamily: "var(--font-serif)",
          color: "#f8f9fb",
        }}
        animate={{
          filter: [
            "drop-shadow(0 0 20px rgba(255,255,255,0.4))",
            "drop-shadow(0 0 34px rgba(255,255,255,0.65))",
            "drop-shadow(0 0 20px rgba(255,255,255,0.4))",
          ],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        I
      </motion.div>

      {/* Beam: contained strictly within its own box so the blur glow cannot bleed sideways */}
      <div className="relative w-[2px] h-[160px] md:h-[200px] overflow-hidden">
        <div
          className="absolute -inset-x-2 inset-y-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.08) 45%, rgba(255,255,255,0) 80%)",
            filter: "blur(4px)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0.45) 40%, rgba(255,255,255,0.1) 75%, rgba(255,255,255,0) 100%)",
          }}
        />
      </div>
    </motion.div>
  );
}