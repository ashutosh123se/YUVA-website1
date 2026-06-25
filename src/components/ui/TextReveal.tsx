"use client";

import { motion, useReducedMotion } from "framer-motion";

interface TextRevealProps {
  text: string;
  className?: string;
  highlight?: string;
  highlightClassName?: string;
}

export function TextReveal({
  text,
  className = "",
  highlight,
  highlightClassName = "text-gradient-red",
}: TextRevealProps) {
  const reduceMotion = useReducedMotion();

  if (highlight && text.includes(highlight)) {
    const [before, after] = text.split(highlight);
    return (
      <span className={className}>
        {before}
        <span className={highlightClassName}>{highlight}</span>
        {after}
      </span>
    );
  }

  const words = text.split(" ");

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="inline-block mr-[0.28em]"
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.55,
            delay: 0.12 + i * 0.045,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
