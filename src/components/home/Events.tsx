"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { IconArrow } from "@/components/icons/LineIcons";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Motion";
import { IMAGES } from "@/lib/navigation";

const events = [
  {
    id: "mental-health",
    date: "10.10.2024",
    day: "10",
    month: "Oct",
    year: "2024",
    title: "World Mental Health Day 2024",
    description:
      "The overall objective of World Mental Health Day is to raise awareness of mental health issues around the world and to mobilise efforts in support of mental health.",
    href: "/blog",
    image: "https://yuva.info/wp-content/uploads/2024/06/21664.jpg",
    location: "Global",
  },
  {
    id: "csr",
    date: "01.11.2024",
    day: "01",
    month: "Nov",
    year: "2024",
    title: "National CSR Conference 2024",
    description:
      "YUVA India is organising a National CSR Conference 2024 in Mumbai, bringing together the 200 top NGOs of India to discuss CSR and its impact on society.",
    href: "/blog",
    image: IMAGES.eventFeatured,
    location: "Mumbai, India",
  },
  {
    id: "youth",
    date: "12.08.2024",
    day: "12",
    month: "Aug",
    year: "2024",
    title: "International Youth Day 2024",
    description:
      "International Youth Day is commemorated every year on 12 August, bringing youth issues to the attention of the international community.",
    href: "/blog",
    image: "https://yuva.info/wp-content/uploads/2024/06/21664.jpg",
    location: "Mauritius & India",
  },
  {
    id: "literacy",
    date: "08.09.2024",
    day: "08",
    month: "Sep",
    year: "2024",
    title: "International Literacy Day 2024",
    description:
      "YUVA will celebrate International Literacy Day under the theme of promoting multilingual education for mutual understanding and peace.",
    href: "/blog",
    image: IMAGES.mission,
    location: "Mauritius",
  },
];

export function Events() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const featured = events[active];

  return (
    <section className="relative overflow-hidden section-spacing bg-ink text-white noise-overlay">
      <div className="absolute inset-0 bg-grid-light opacity-[0.06] pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-yuva-red/60 to-transparent" />
      <div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-yuva-red/12 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-8 right-6 md:right-12 font-display text-[120px] md:text-[180px] font-black leading-none select-none text-white/[0.03]"
        aria-hidden="true"
      >
        05
      </span>

      <div className="container-yuva relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <Reveal>
            <Eyebrow light>World Events</Eyebrow>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-tight max-w-lg">
              Where <span className="text-gradient-red">change</span> happens
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/blog" variant="outline-light">
              All Events
            </Button>
          </Reveal>
        </div>

        {/* Featured showcase */}
        <Reveal variant="scaleIn">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 mb-10 md:mb-12 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.5)]">
            <div className="grid lg:grid-cols-2 min-h-[320px] md:min-h-[400px]">
              {/* Image panel */}
              <div className="relative min-h-[240px] lg:min-h-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={featured.id}
                    className="absolute inset-0"
                    initial={reduceMotion ? false : { opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image
                      src={featured.image}
                      alt={featured.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover image-warm"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-ink/90 lg:bg-gradient-to-r lg:from-transparent lg:to-ink" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent lg:hidden" />

                {/* Giant date watermark */}
                <div
                  className="absolute bottom-4 left-4 md:bottom-8 md:left-8 font-display font-black text-white/[0.08] text-[8rem] md:text-[10rem] leading-none pointer-events-none select-none"
                  aria-hidden="true"
                >
                  {featured.day}
                </div>
              </div>

              {/* Detail panel */}
              <div className="relative flex flex-col justify-center p-8 md:p-10 lg:p-12 bg-gradient-to-br from-ink-soft to-ink">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={featured.id}
                    initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex flex-col items-center justify-center w-16 h-16 rounded-xl bg-yuva-red/15 border border-yuva-red/30 shrink-0">
                        <span className="font-display text-2xl font-bold text-yuva-red leading-none">
                          {featured.day}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider text-white/50 font-semibold mt-0.5">
                          {featured.month}
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-gold font-semibold">
                          {featured.location}
                        </p>
                        <p className="text-sm text-white/40">{featured.year}</p>
                      </div>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-snug mb-4">
                      {featured.title}
                    </h3>
                    <p className="text-stone text-[15px] md:text-base leading-relaxed mb-8 max-w-md">
                      {featured.description}
                    </p>
                    <Link
                      href={featured.href}
                      className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white hover:text-yuva-red transition-colors group"
                    >
                      Learn More
                      <IconArrow className="transition-transform group-hover:translate-x-2" />
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Event selector cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {events.map((event, i) => {
            const isActive = i === active;
            return (
              <Reveal key={event.id} delay={i * 0.06}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`group w-full text-left rounded-xl overflow-hidden border transition-all duration-300 ${
                    isActive
                      ? "border-yuva-red/60 ring-1 ring-yuva-red/30 shadow-[0_0_40px_-8px_rgba(163,30,34,0.4)]"
                      : "border-white/10 hover:border-white/25 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="relative h-28 overflow-hidden">
                    <Image
                      src={event.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className={`object-cover transition-transform duration-600 ${isActive ? "scale-105" : "group-hover:scale-105"} image-warm`}
                    />
                    <div className={`absolute inset-0 transition-colors duration-300 ${isActive ? "bg-yuva-red/20" : "bg-ink/40 group-hover:bg-ink/25"}`} />
                    <span className="absolute top-3 left-3 font-display text-2xl font-bold text-white/90">
                      {event.day}
                    </span>
                  </div>
                  <div className="p-4">
                    <time className="text-[10px] font-bold uppercase tracking-wider text-yuva-red">
                      {event.date}
                    </time>
                    <p className={`font-display text-sm font-semibold mt-1 line-clamp-2 leading-snug transition-colors ${isActive ? "text-white" : "text-white/70 group-hover:text-white"}`}>
                      {event.title}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
