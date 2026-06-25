"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SectionShell } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GradientOrb } from "@/components/ui/Motion";

interface ComingSoonProps {
  title: string;
  sectionLabel: string;
}

export function ComingSoon({ title, sectionLabel }: ComingSoonProps) {
  const reduceMotion = useReducedMotion();

  return (
    <SectionShell orbs className="min-h-[65vh] flex items-center">
      <GradientOrb className="top-20 -right-20" color="red" size="lg" />

      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-[clamp(8rem,20vw,16rem)] font-black text-yuva-red/[0.035] leading-none select-none pointer-events-none overflow-hidden"
        animate={reduceMotion ? {} : { x: [0, -12, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        YUVA
      </motion.div>

      <div className="relative z-10 py-12 md:py-16 max-w-2xl">
        <Eyebrow>{sectionLabel}</Eyebrow>

        <motion.h1
          className="font-display text-[clamp(2rem,5vw,3.25rem)] font-bold text-ink mb-5 leading-tight"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>

        <motion.p
          className="text-slate text-[16px] md:text-[17px] mb-10 leading-relaxed"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          We&apos;re building this page. Check back soon — or explore what&apos;s live today.
        </motion.p>

        <motion.div
          className="w-full max-w-md mb-12"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate mb-2 font-semibold">
            <span>In progress</span>
            <span>Coming soon</span>
          </div>
          <div className="h-1.5 bg-stone/80 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-yuva-red to-gold"
              initial={{ width: "0%" }}
              animate={{ width: "42%" }}
              transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <Button href="/">Back to Home</Button>
          <Button href="/contact" variant="outline">
            Contact Us
          </Button>
        </motion.div>
      </div>
    </SectionShell>
  );
}
