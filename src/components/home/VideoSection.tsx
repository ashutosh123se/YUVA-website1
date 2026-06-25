"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { IconPlay } from "@/components/icons/LineIcons";
import { Button } from "@/components/ui/Button";
import { SectionHeading, SectionShell } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Motion";

const YOUTUBE_ID = "rhg2h_wqTk8";

export function VideoSection() {
  const [playing, setPlaying] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <SectionShell dark number="04" className="!py-0 noise-overlay">
      <div className="relative z-10 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <SectionHeading
              light
              className="mb-0"
              eyebrow="Our Story"
              title={
                <>
                  See YUVA&apos;s work <span className="text-gradient-red">in action</span>
                </>
              }
              description="From Port Louis to Mumbai — grassroots programmes that put children and young people at the centre of everything we do."
            />
            <div className="mt-8">
              <Button href="/donate/give-a-gift">Take Action</Button>
            </div>
          </Reveal>

          <Reveal delay={0.15} variant="scaleIn">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-yuva-red/40 via-transparent to-gold/25 opacity-60 blur-lg group-hover:opacity-90 transition-opacity duration-500" />
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/15 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.6)]">
                {playing ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0`}
                    title="YUVA — Our Story"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                ) : (
                  <>
                    <div
                      className="absolute inset-0 bg-cover bg-center image-cinematic scale-105 group-hover:scale-110 transition-transform duration-700"
                      style={{
                        backgroundImage: `url(https://img.youtube.com/vi/${YOUTUBE_ID}/maxresdefault.jpg)`,
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-ink/10" />
                    <button
                      type="button"
                      onClick={() => setPlaying(true)}
                      className="absolute inset-0 flex items-center justify-center"
                      aria-label="Play YUVA video"
                    >
                      <div className="relative">
                        {!reduceMotion && (
                          <>
                            <span className="absolute inset-0 rounded-full bg-yuva-red/30 animate-[pulse-ring_2s_ease-out_infinite]" />
                            <span className="absolute inset-0 rounded-full bg-yuva-red/20 animate-[pulse-ring_2s_ease-out_infinite_0.5s]" />
                          </>
                        )}
                        <motion.span
                          className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-yuva-red text-white shadow-[0_0_48px_rgba(163,30,34,0.5)] ring-4 ring-white/10"
                          whileHover={reduceMotion ? {} : { scale: 1.08 }}
                          whileTap={reduceMotion ? {} : { scale: 0.96 }}
                        >
                          <IconPlay className="w-7 h-7 ml-1" />
                        </motion.span>
                      </div>
                    </button>
                  </>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
