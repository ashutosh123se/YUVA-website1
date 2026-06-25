"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SectionHeading, SectionShell } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { IMAGES } from "@/lib/navigation";

const articles = [
  {
    title: "Team Mauritius 2026 Meets Team North Macedonia in a Powerful FIRST Global Cultural Exchange",
    date: "7 June 2026",
    image: IMAGES.article1,
    href: "/blog",
    featured: true,
  },
  {
    title: "Team Mauritius 2026 Is Formed: YUVA's Young Robotics Team Begins Its Road to Incheon",
    date: "20 May 2026",
    image: IMAGES.article2,
    href: "/blog",
    featured: false,
  },
  {
    title: "Beyond Policy Talk: YUVA at the World Bank CSO Roundtable",
    date: "14 May 2026",
    image: IMAGES.article3,
    href: "/blog",
    featured: false,
  },
  {
    title: "From Port Louis to Incheon: FIRST Global Mauritius Begins Its 2026 Robotics Journey",
    date: "12 May 2026",
    image: IMAGES.article4,
    href: "/blog",
    featured: false,
  },
  {
    title: "How YUVA Mauritius Helped Women Home-Based Workers Step Into Growth",
    date: "3 May 2026",
    image: IMAGES.article5,
    href: "/blog",
    featured: false,
  },
  {
    title: "Social Innovation in Mauritius: Solving Real Problems With Practical Ideas",
    date: "6 April 2026",
    image: IMAGES.article6,
    href: "/blog",
    featured: false,
  },
];

export function Articles() {
  const reduceMotion = useReducedMotion();
  const [featured, ...rest] = articles;

  return (
    <SectionShell number="06" className="bg-gradient-to-b from-paper to-surface/80">
      <SectionHeading
        eyebrow="Latest Stories"
        title={
          <>
            News from the <span className="text-gradient-red">field</span>
          </>
        }
        description="Robotics, policy, empowerment — stories from the young people shaping Mauritius and India."
      />

      <div className="grid lg:grid-cols-12 gap-6 mb-12">
        <Reveal className="lg:col-span-7">
          <Link href={featured.href} className="group block h-full">
            <motion.article
              className="card-premium h-full min-h-[420px] relative overflow-hidden"
              whileHover={reduceMotion ? {} : { y: -6 }}
            >
              <Image
                src={featured.image}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover image-warm transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
              <div className="absolute bottom-0 p-8 md:p-10">
                <time className="text-[11px] font-bold uppercase tracking-[0.16em] text-yuva-red">
                  {featured.date}
                </time>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white mt-3 leading-snug group-hover:text-gold transition-colors line-clamp-3">
                  {featured.title}
                </h3>
              </div>
            </motion.article>
          </Link>
        </Reveal>

        <Stagger className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-5">
          {rest.slice(0, 3).map((article) => (
            <StaggerItem key={article.title}>
              <Link href={article.href} className="group block h-full">
                <article className="card-premium flex gap-4 p-3 h-full overflow-hidden">
                  <div className="relative w-24 h-24 md:w-28 md:h-28 shrink-0 rounded-lg overflow-hidden">
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="112px"
                      className="object-cover image-warm group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="py-1 min-w-0 flex flex-col justify-center">
                    <time className="text-[10px] font-bold uppercase tracking-wider text-yuva-red">
                      {article.date}
                    </time>
                    <h3 className="font-display text-[15px] font-semibold text-ink mt-1 line-clamp-3 group-hover:text-yuva-red transition-colors leading-snug">
                      {article.title}
                    </h3>
                  </div>
                </article>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        {rest.slice(3).map((article) => (
          <StaggerItem key={article.title}>
            <Link href={article.href} className="group block">
              <article className="card-premium overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={article.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover image-warm group-hover:scale-105 transition-transform duration-600"
                  />
                </div>
                <div className="p-5">
                  <time className="text-[10px] font-bold uppercase tracking-wider text-yuva-red">
                    {article.date}
                  </time>
                  <h3 className="font-display text-[17px] font-semibold text-ink mt-2 line-clamp-2 group-hover:text-yuva-red transition-colors">
                    {article.title}
                  </h3>
                </div>
              </article>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal>
        <div className="text-center">
          <Button href="/blog" variant="outline">
            View All Articles
          </Button>
        </div>
      </Reveal>
    </SectionShell>
  );
}
