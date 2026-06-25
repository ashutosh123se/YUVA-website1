"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMounted } from "@/hooks/useMounted";

const items = [
  "Mauritius & India",
  "Award-Winning NGO",
  "Grassroots Movement",
  "Education · Health · Empowerment",
  "Since 2010",
  "Hard-Edged Hope",
  "100k Meals per Year",
  "8,600+ Volunteers",
];

export function TrustMarquee() {
  const mounted = useMounted();
  const reduceMotion = useReducedMotion();
  const track = [...items, ...items];
  const shouldAnimate = mounted && reduceMotion !== true;

  return (
    <div className="relative z-30 border-y border-white/10 bg-gradient-to-r from-ink via-ink-soft to-ink overflow-hidden py-5">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-ink to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-ink to-transparent z-10 pointer-events-none" />
      <motion.div
        className="flex w-max gap-12 md:gap-16"
        animate={shouldAnimate ? { x: ["0%", "-50%"] } : false}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {track.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-12 md:gap-16 text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.2em] text-white/60 whitespace-nowrap"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${i % 2 === 0 ? "bg-yuva-red" : "bg-gold/80"}`}
              aria-hidden="true"
            />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
