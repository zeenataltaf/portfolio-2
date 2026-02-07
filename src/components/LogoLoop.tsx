"use client";

import { motion } from "framer-motion";

const logos = ["Next.js", "TypeScript", "Tailwind", "Framer", "AI"];

export default function LogoLoop() {
  return (
    <div className="overflow-hidden w-full py-10">
      <motion.div
        animate={{ x: ["0%", "-100%"] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="flex gap-10 whitespace-nowrap"
      >
        {logos.concat(logos).map((logo, i) => (
          <span
            key={i}
            className="text-xl font-bold opacity-70 text-cyan-300"
          >
            {logo}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
