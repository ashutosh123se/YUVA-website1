"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { IndiaFlag, MauritiusFlag } from "@/components/icons/Flags";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AnimatedCounter, GradientOrb, GridOverlay } from "@/components/ui/Motion";
import { IMAGES } from "@/lib/navigation";

const ease = [0.22, 1, 0.36, 1] as const;

const heroStats = [
  { value: "100k", label: "Meals / year" },
  { value: "8.6k", label: "Volunteers" },
  { value: "1,372+", label: "Campaigns" },
  { value: "78", label: "Monthly donors" },
];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden noise-overlay -mt-[var(--site-header-height)] pt-[var(--site-header-height)]"
    >
      {/* Background layer */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={reduceMotion ? {} : { y: imageY, scale: imageScale }}
      >
        <Image
          src={IMAGES.hero}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className={`object-cover object-[center_25%] image-cinematic ${reduceMotion ? "" : "animate-ken-burns"}`}
          aria-hidden="true"
        />
      </motion.div>

      <div className="absolute inset-0 mesh-hero" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-paper pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/4 right-0 w-[55%] h-[60%] bg-[radial-gradient(ellipse_at_center,rgba(163,30,34,0.18),transparent_70%)] animate-aurora pointer-events-none"
        aria-hidden="true"
      />
      <GridOverlay dark />
      <GradientOrb className="-top-40 right-0 opacity-70" color="red" size="lg" />
      <GradientOrb className="bottom-40 -left-20 opacity-50" color="gold" size="md" />

      {/* Decorative vertical rule */}
      <div
        className="absolute left-[clamp(1.25rem,4vw,2.5rem)] top-32 bottom-32 w-px bg-gradient-to-b from-transparent via-yuva-red/50 to-transparent hidden lg:block"
        aria-hidden="true"
      />

      <motion.div
        className="container-yuva relative z-10 flex-1 flex flex-col justify-center pt-10 pb-6 md:pb-8 w-full"
        style={reduceMotion ? {} : { y: contentY, opacity }}
      >
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Copy */}
          <div className="lg:col-span-6 xl:col-span-5 lg:pl-6">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <Eyebrow light>YUVA · MAURITIUS &amp; INDIA</Eyebrow>
            </motion.div>

            <h1 className="font-display font-bold text-white leading-[0.95] mb-6">
              <motion.span
                className="block text-[clamp(2.75rem,7vw,5.5rem)] tracking-tight"
                initial={reduceMotion ? false : { opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease }}
              >
                Be the
              </motion.span>
              <motion.span
                className="block text-[clamp(3rem,8vw,6.5rem)] text-gradient-red font-extrabold -mt-1"
                initial={reduceMotion ? false : { opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.22, ease }}
              >
                Change.
              </motion.span>
            </h1>

            <motion.div
              className="h-px w-24 bg-gradient-to-r from-yuva-red via-gold to-transparent mb-7"
              initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease }}
              style={{ originX: 0 }}
            />

            <motion.p
              className="text-[17px] md:text-lg text-white/78 max-w-md mb-8 leading-relaxed"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease }}
            >
              The largest and most active award-winning NGO of Mauritius and India — grassroots
              work for children and young people who need it most.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-3 mb-8"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48, ease }}
            >
              <Button href="/activism/2023-projects-update">Our Projects</Button>
              <Button href="/blog" variant="outline-light">
                News &amp; Events
              </Button>
            </motion.div>

            <motion.div
              className="flex flex-wrap items-center gap-4 text-[13px] text-white/65"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 glass-dark rounded-full px-4 py-2">
                <MauritiusFlag className="w-4 h-3 rounded-sm" />
                Port Louis
              </span>
              <span className="inline-flex items-center gap-2 glass-dark rounded-full px-4 py-2">
                <IndiaFlag className="w-4 h-3 rounded-sm" />
                Mumbai
              </span>
            </motion.div>
          </div>

          {/* Framed photo composition — desktop */}
          <div className="hidden lg:block lg:col-span-6 xl:col-span-7 relative h-[min(58vh,520px)]">
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.35, ease }}
            >
              {/* Glow behind frame */}
              <div className="absolute w-[85%] h-[90%] rounded-3xl bg-yuva-red/25 blur-3xl" aria-hidden="true" />

              {/* Offset border frame */}
              <div
                className="absolute w-[68%] h-[84%] rounded-2xl border border-yuva-red/40 rotate-3 translate-x-3 translate-y-3 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute w-[68%] h-[84%] rounded-2xl border border-gold/30 -rotate-2 -translate-x-2 -translate-y-2 pointer-events-none"
                aria-hidden="true"
              />

              {/* Main framed image */}
              <motion.div
                className="relative w-[68%] h-[84%] rounded-2xl overflow-hidden border border-white/20 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.55)]"
                whileHover={reduceMotion ? {} : { scale: 1.02, rotate: 0.5 }}
                transition={{ duration: 0.5, ease }}
              >
                <Image
                  src={IMAGES.mission}
                  alt="YUVA fieldwork with children in Mauritius"
                  fill
                  sizes="45vw"
                  className="object-cover object-[center_20%] image-warm"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-white/5" />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/50 font-semibold mb-1">
                    Fieldwork · Mauritius
                  </p>
                  <p className="font-display text-xl font-semibold text-white">Hard-edged hope</p>
                </div>
              </motion.div>

              {/* Floating award chip */}
              <motion.div
                className="absolute top-6 right-[4%] z-10 glass-dark rounded-xl px-4 py-3 border border-white/15 shadow-xl"
                animate={reduceMotion ? {} : { y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="text-[9px] uppercase tracking-widest text-gold font-bold">Award-winning</p>
                <p className="font-display text-lg font-bold text-white">NGO</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom stats ribbon */}
      <motion.div
        className="relative z-20 stat-ribbon"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease }}
      >
        <div className="container-yuva py-5 md:py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {heroStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center md:text-left md:border-l md:border-white/10 md:pl-6 first:md:border-0 first:md:pl-0"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.08, duration: 0.5 }}
              >
                <AnimatedCounter
                  value={stat.value}
                  className="font-display text-2xl md:text-[2rem] font-bold text-white tabular-nums block"
                />
                <span className="text-[10px] uppercase tracking-[0.16em] text-gold/70 font-semibold mt-1.5 block">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-[7.5rem] md:bottom-[8rem] left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/30 z-20 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        aria-hidden="true"
      >
        <motion.div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
          <motion.div
            className="w-1 h-1.5 rounded-full bg-yuva-red"
            animate={reduceMotion ? {} : { y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
