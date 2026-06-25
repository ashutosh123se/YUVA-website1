"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

type ButtonVariant = "primary" | "outline" | "outline-light" | "ghost";

interface ButtonProps {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-yuva-red text-white border border-yuva-red/80 hover:bg-yuva-red-dark shadow-[0_8px_32px_-8px_rgba(163,30,34,0.55)] hover:shadow-[0_12px_40px_-8px_rgba(163,30,34,0.65)]",
  outline:
    "bg-surface/50 text-ink border border-ink/15 hover:bg-ink hover:text-white hover:border-ink backdrop-blur-md",
  "outline-light":
    "bg-white/8 text-white border border-white/25 hover:bg-white hover:text-ink backdrop-blur-lg",
  ghost: "bg-transparent text-yuva-red hover:text-yuva-red-dark",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  href,
}: ButtonProps) {
  const reduceMotion = useReducedMotion();
  const classes = `btn-shine relative inline-flex items-center justify-center gap-2.5 px-8 py-4 text-[14px] font-semibold tracking-[0.04em] uppercase rounded-lg transition-all duration-300 ${variantClasses[variant]} ${className}`;

  return (
    <motion.span
      className="inline-flex"
      whileHover={reduceMotion ? undefined : { scale: 1.04, y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
    >
      <Link href={href} className={classes}>
        {children}
      </Link>
    </motion.span>
  );
}
