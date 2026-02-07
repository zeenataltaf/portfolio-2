"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type Item = {
  label: string;
  href: string;
};

export default function GooeyNav({ items }: { items: Item[] }) {
  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="backdrop-blur-xl bg-white/10 px-6 py-3 rounded-full shadow-lg flex gap-6"
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-sm font-medium text-grey hover:text-cyan-300 transition"
        >
          {item.label}
        </Link>
      ))}
    </motion.nav>
  );
}
