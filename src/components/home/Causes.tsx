"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { IconArrow } from "@/components/icons/LineIcons";
import { Button } from "@/components/ui/Button";
import { SectionHeading, SectionShell } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Motion";
import { IMAGES } from "@/lib/navigation";

const causes = [
  {
    number: "01",
    title: "Sponsor a Child's Education",
    description:
      "Sponsor a child's education and change a life. Funds raised are used to assist our children with various critical educational needs.",
    image: IMAGES.causeEducation,
    href: "/donate/sponsor-a-childs-education",
  },
  {
    number: "02",
    title: "Donate Your Used Clothes",
    description:
      "Donate your used clothes to keep them out of the trash. Put the clothes into the hands of someone who can give them a second life.",
    image: IMAGES.causeClothes,
    href: "/donate/donate-your-clothes",
  },
  {
    number: "03",
    title: "Make a Christmas Donation",
    description:
      "Sadly, thousands of children in Mauritius and India will go without receiving a gift this Christmas simply because their families can't afford it.",
    image: IMAGES.causeChristmas,
    href: "/donate/make-a-christmas-donation",
  },
];

export function Causes() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionShell number="03" orbs>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
        <SectionHeading
          className="mb-0"
          eyebrow="Ways to Give"
          title={
            <>
              Bring <span className="text-gradient-red">hope</span> where it&apos;s needed most
            </>
          }
          description="Every contribution — big or small — reaches children and families across Mauritius and India."
        />
        <Button href="/activism/ongoing-projects/education" variant="outline">
          All Causes
        </Button>
      </div>

      <Stagger className="space-y-6 md:space-y-8">
        {causes.map((cause, i) => {
          const reversed = i % 2 === 1;
          return (
            <StaggerItem key={cause.number}>
              <motion.article
                className="card-premium grid md:grid-cols-12 overflow-hidden group"
                whileHover={reduceMotion ? {} : { y: -4 }}
              >
                <div
                  className={`md:col-span-5 relative min-h-[240px] md:min-h-[280px] overflow-hidden ${
                    reversed ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={cause.image}
                    alt={cause.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 42vw"
                    className="object-cover image-editorial transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-ink/50 to-transparent md:bg-gradient-to-t md:from-ink/55 md:to-transparent" />
                  <span className="absolute top-5 left-5 font-display text-6xl font-bold text-white/10">
                    {cause.number}
                  </span>
                </div>
                <div
                  className={`md:col-span-7 p-8 md:p-10 lg:p-12 flex flex-col justify-center ${
                    reversed ? "md:order-1" : ""
                  }`}
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-yuva-red mb-3">
                    Cause {cause.number}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-ink mb-3 group-hover:text-yuva-red transition-colors">
                    {cause.title}
                  </h3>
                  <p className="text-slate text-[15px] leading-relaxed mb-6 max-w-lg">{cause.description}</p>
                  <Link
                    href={cause.href}
                    className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-yuva-red group/link w-fit"
                  >
                    Donate Now
                    <IconArrow className="transition-transform group-hover/link:translate-x-2" />
                  </Link>
                </div>
              </motion.article>
            </StaggerItem>
          );
        })}
      </Stagger>
    </SectionShell>
  );
}
