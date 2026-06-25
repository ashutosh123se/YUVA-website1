"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useMounted } from "@/hooks/useMounted";

const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease } },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: "fadeUp" | "fadeIn" | "scaleIn";
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "fadeUp",
}: RevealProps) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();
  const variants = { fadeUp, fadeIn, scaleIn }[variant];

  if (!mounted || reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
}

export function Stagger({ children, className = "" }: StaggerProps) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();

  if (!mounted || reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={staggerContainer}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();

  if (!mounted || reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  );
}

interface CounterProps {
  value: string;
  className?: string;
}

export function AnimatedCounter({ value, className = "" }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState("0");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(value);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const suffix = value.match(/[^\d.,]+$/)?.[0] ?? "";
        const numStr = value.replace(/[^0-9.]/g, "");
        const target = parseFloat(numStr);
        const isFloat = numStr.includes(".");
        const duration = 1800;
        const start = performance.now();

        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          const current = target * eased;

          let formatted: string;
          if (isFloat) {
            formatted = current.toFixed(1);
          } else if (target >= 1000) {
            formatted = Math.round(current).toLocaleString();
          } else {
            formatted = String(Math.round(current));
          }

          setDisplay(`${formatted}${suffix}`);
          if (t < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

interface GradientOrbProps {
  className?: string;
  color?: "red" | "gold";
  size?: "sm" | "md" | "lg";
}

export function GradientOrb({ className = "", color = "red", size = "md" }: GradientOrbProps) {
  const sizes = { sm: "w-48 h-48", md: "w-72 h-72", lg: "w-96 h-96" };
  const colors = {
    red: "bg-yuva-red/20",
    gold: "bg-gold/15",
  };

  return (
    <div
      className={`absolute rounded-full blur-3xl pointer-events-none animate-orb ${sizes[size]} ${colors[color]} ${className}`}
      aria-hidden="true"
    />
  );
}

export function GridOverlay({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${dark ? "bg-grid-light opacity-30" : "bg-grid opacity-50"}`}
      aria-hidden="true"
    />
  );
}
