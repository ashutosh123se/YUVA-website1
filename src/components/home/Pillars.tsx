"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  IconEducation,
  IconEmployment,
  IconEmpowerment,
  IconHealth,
} from "@/components/icons/LineIcons";
import { SectionHeading, SectionShell } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Motion";

const pillars = [
  {
    icon: IconEducation,
    title: "Education",
    body: "School fees, uniforms, supplies, tutoring and scholarships — invested in helping kids complete school through tools that fit their reality.",
    span: "lg:col-span-2 lg:row-span-2",
    featured: true,
  },
  {
    icon: IconEmployment,
    title: "Employment",
    body: "Mock interviews, résumé writing, job connections, and vocational training to build workplace skills that change lives.",
    span: "",
    featured: false,
  },
  {
    icon: IconEmpowerment,
    title: "Empowerment",
    body: "Leadership, teamwork and confidence programmes that create a positive ripple across communities.",
    span: "",
    featured: false,
  },
  {
    icon: IconHealth,
    title: "Health",
    body: "Healthy habits and connections to services when young people need help most.",
    span: "lg:col-span-2",
    featured: false,
  },
];

export function Pillars() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionShell dark number="02" className="!pb-20">
      <SectionHeading
        light
        eyebrow="Programme Areas"
        title={
          <>
            Four pillars of <span className="text-gradient-red">lasting change</span>
          </>
        }
        description="Education, employment, empowerment, and health — interconnected pathways to sustained well-being for children and young people."
      />

      <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 auto-rows-fr">
        {pillars.map((pillar) => (
          <StaggerItem key={pillar.title} className={pillar.span}>
            <motion.article
              className={`card-dark h-full p-7 md:p-8 flex flex-col ${pillar.featured ? "card-dark-featured lg:p-10" : ""}`}
              whileHover={reduceMotion ? {} : { y: -4 }}
            >
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-yuva-red/15 border border-yuva-red/25">
                <pillar.icon className="w-6 h-6 text-yuva-red" />
              </div>
              <h3 className={`font-display font-semibold text-white mb-3 ${pillar.featured ? "text-2xl md:text-3xl" : "text-xl"}`}>
                {pillar.title}
              </h3>
              <p className={`text-stone leading-relaxed ${pillar.featured ? "text-base md:text-[17px]" : "text-sm md:text-[15px]"}`}>
                {pillar.body}
              </p>
              {pillar.featured && (
                <div className="mt-auto pt-8">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-yuva-red/80 font-semibold">
                    Core Programme
                  </span>
                </div>
              )}
            </motion.article>
          </StaggerItem>
        ))}
      </Stagger>
    </SectionShell>
  );
}
