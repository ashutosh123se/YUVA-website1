"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Eyebrow } from "./Eyebrow";
import { GradientOrb, GridOverlay } from "./Motion";
import { useMounted } from "@/hooks/useMounted";

interface SectionShellProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  dark?: boolean;
  number?: string;
  orbs?: boolean;
}

export function SectionShell({
  children,
  id,
  className = "",
  dark = false,
  number,
  orbs = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden section-spacing ${dark ? "bg-ink text-white" : "mesh-paper"} ${className}`}
    >
      {dark ? (
        <>
          <GridOverlay dark />
          <div className="absolute inset-0 mesh-dark opacity-90 pointer-events-none" aria-hidden="true" />
        </>
      ) : (
        <div className="absolute inset-0 bg-grid opacity-[0.35] pointer-events-none" aria-hidden="true" />
      )}
      {orbs && (
        <>
          <GradientOrb className="top-0 -right-32 opacity-70" color="red" size="lg" />
          <GradientOrb className="bottom-0 -left-24 opacity-50" color="gold" size="md" />
        </>
      )}
      {number && (
        <span
          className={`pointer-events-none absolute top-8 right-6 md:right-12 font-display text-[120px] md:text-[180px] font-black leading-none select-none ${
            dark ? "text-white/[0.03]" : "text-yuva-red/[0.04]"
          }`}
          aria-hidden="true"
        >
          {number}
        </span>
      )}
      <div className="container-yuva relative z-10">{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  light?: boolean;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();
  const centered = align === "center";
  const wrapperClass = `mb-12 md:mb-16 max-w-3xl ${centered ? "mx-auto text-center" : ""} ${className}`;

  const content = (
    <>
      <Eyebrow light={light} className={centered ? "justify-center" : ""}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={`font-display text-[clamp(1.875rem,4.2vw,3rem)] font-bold leading-[1.06] tracking-tight ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-[16px] md:text-[17px] leading-relaxed ${light ? "text-stone" : "text-slate"}`}>
          {description}
        </p>
      )}
    </>
  );

  if (!mounted || reduceMotion) {
    return <div className={wrapperClass}>{content}</div>;
  }

  return (
    <motion.div
      className={wrapperClass}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {content}
    </motion.div>
  );
}
