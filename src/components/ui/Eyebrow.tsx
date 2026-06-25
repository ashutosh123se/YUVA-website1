"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMounted } from "@/hooks/useMounted";

interface MarkerRuleProps {
  className?: string;
  animate?: boolean;
}

export function MarkerRule({ className = "", animate = false }: MarkerRuleProps) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();
  const shouldAnimate = animate && mounted && reduceMotion !== true;

  if (shouldAnimate) {
    return (
      <motion.span
        className={`inline-block h-px bg-yuva-red shrink-0 origin-left ${className}`}
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: 24, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />
    );
  }

  return (
    <span
      className={`inline-block h-px w-6 bg-yuva-red shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}

export function Eyebrow({ children, className = "", light = false }: EyebrowProps) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();
  const labelClass = `text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.14em] ${
    light ? "text-white/85" : "text-slate"
  }`;
  const rowClass = `flex items-center gap-3 mb-5 ${className}`;

  if (!mounted || reduceMotion) {
    return (
      <div className={rowClass}>
        <MarkerRule />
        <span className={labelClass}>{children}</span>
      </div>
    );
  }

  return (
    <motion.div
      className={rowClass}
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <MarkerRule animate />
      <span className={labelClass}>{children}</span>
    </motion.div>
  );
}
