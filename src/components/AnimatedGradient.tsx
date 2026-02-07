"use client";

import { motion } from "framer-motion";

export default function AnimatedGradient() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -top-32 -left-32 w-150 h-150 rounded-full 
                   bg-linear-to-tr from-cyan-400 via-blue-500 to-indigo-600 
                   opacity-30 blur-1xl"
        animate={{
         x: [0, 220, -140, 0],
y: [0, -180, 140, 0],

        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-0 right-0 w-125 h-125 rounded-full 
                   bg-linear-to-tr from-purple-500 via-pink-500 to-red-500 
                   opacity-20 blur-3xl"
        animate={{
          x: [0, -150, 150, 0],
          y: [0, 120, -120, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
