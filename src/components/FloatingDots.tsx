"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const DOT_COUNT = 20;

type Dot = {
  x: number;
  y: number;
  delay: number;
  duration: number;
};

export default function FloatingDots() {
  const [dots, setDots] = useState<Dot[]>([]);

  useEffect(() => {
    // Runs ONLY on client → safe
    const generatedDots = Array.from({ length: DOT_COUNT }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      delay: Math.random() * 2,
      duration: 4 + Math.random() * 6,
    }));

    setDots(generatedDots);
  }, []);

  // ⛔ Prevent server/client mismatch
  if (dots.length === 0) return null;

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {dots.map((dot, i) => (
        <motion.span
          key={i}
          className="absolute w-2 h-2 rounded-full bg-cyan-800/40"
          style={{
            transform: `translate(${dot.x}px, ${dot.y}px)`,
          }}
          animate={{
            y: [dot.y, dot.y - 40, dot.y],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: dot.delay,
          }}
        />
      ))}
    </div>
  );
}
