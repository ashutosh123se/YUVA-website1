"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SectionHeading, SectionShell } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Motion";
import { IMAGES } from "@/lib/navigation";

export function Mission() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionShell number="01" orbs>
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <SectionHeading
            eyebrow="Our Mission"
            title={
              <>
                One of the largest NGOs of{" "}
                <span className="text-gradient-red">Mauritius &amp; India</span>
              </>
            }
          />
          <Reveal>
            <p className="prose-yuva text-slate text-[16px] md:text-[17px] leading-relaxed mb-10">
              Everything we do at YUVA has one goal: the sustained well-being of children and
              young people, especially the most vulnerable. We work with families, communities,
              and partners to ensure that children and young people enjoy good health, are educated
              for life, experience the love of parents and their surroundings, and are cared for,
              protected, and participating.
            </p>
            <Button href="/about-us/our-focus" variant="outline">
              About Us
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.12} variant="scaleIn">
          <div className="relative lg:pl-6">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-yuva-red/15 via-transparent to-gold/10 blur-2xl opacity-60" aria-hidden="true" />
            <motion.div
              className="relative aspect-[4/5] md:aspect-[4/3] lg:aspect-[4/5] overflow-hidden rounded-2xl border border-stone/80 shadow-[0_40px_80px_-24px_rgba(28,26,24,0.25)]"
              whileHover={reduceMotion ? {} : { scale: 1.015, rotate: 0.5 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={IMAGES.mission}
                alt="YUVA fieldwork with children in Mauritius"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover image-warm"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/5 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 md:p-8">
                <p className="text-[11px] uppercase tracking-[0.2em] text-white/60 font-semibold mb-1">
                  Fieldwork · Mauritius
                </p>
                <p className="font-display text-2xl font-bold text-white">Grassroots Impact</p>
              </div>
            </motion.div>
            <motion.div
              className="absolute -bottom-5 -right-2 md:-right-6 glass rounded-xl px-5 py-4 shadow-xl border border-white/60"
              animate={reduceMotion ? {} : { y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <p className="text-[10px] uppercase tracking-widest text-slate font-bold">Est.</p>
              <p className="font-display text-2xl font-bold text-ink">2010</p>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
