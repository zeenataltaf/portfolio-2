"use client";

import { useEffect, useState } from "react";

type Props = {
  text: string;
  speed?: number;
  loopDelay?: number;
  className?: string;
};

export default function Typewriter({
  text,
  speed = 40,
  loopDelay = 3000,
  className,
}: Props) {
  const [display, setDisplay] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const t = setTimeout(() => {
        setDisplay((prev) => prev + text[index]);
        setIndex(index + 1);
      }, speed);
      return () => clearTimeout(t);
    } else {
      const reset = setTimeout(() => {
        setDisplay("");
        setIndex(0);
      }, loopDelay);
      return () => clearTimeout(reset);
    }
  }, [index, text, speed, loopDelay]);

  return <p className={className}>{display}</p>;
}
