import Image from "next/image";
import Link from "next/link";
import { IconEmail, IconLocation, IconPhone } from "@/components/icons/LineIcons";
import { SocialIcon } from "@/components/icons/SocialIcons";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Motion";
import { IMAGES, SOCIAL_LINKS } from "@/lib/navigation";

const footerColumns = [
  {
    title: "About Us",
    links: [
      { label: "Our Focus", href: "/about-us/our-focus" },
      { label: "Our Belief", href: "/about-us/our-belief" },
      { label: "Our History", href: "/about-us/our-history" },
      { label: "Awards", href: "/about-us/awards-recognitions" },
    ],
  },
  {
    title: "Activism",
    links: [
      { label: "YUVA Mauritius", href: "/activism/yuva-mauritius/port-louis" },
      { label: "YUVA India", href: "/activism/yuva-india" },
      { label: "Poverty in Mauritius", href: "/activism/poverty-mauritius/facts-figures" },
      { label: "Poverty in India", href: "/activism/poverty-india/facts-figures" },
    ],
  },
];

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-display text-base font-semibold mb-5 flex items-center gap-3 text-white tracking-tight">
      <span className="w-5 h-px bg-yuva-red shrink-0" aria-hidden="true" />
      {children}
    </h3>
  );
}

function ContactRow({
  icon: Icon,
  children,
}: {
  icon: typeof IconLocation;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-yuva-red/12 border border-yuva-red/20 shrink-0">
        <Icon className="text-yuva-red" />
      </span>
      <span className="text-[14px] text-stone leading-relaxed pt-1.5 min-w-0">{children}</span>
    </li>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-light opacity-[0.07] pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-yuva-red/80 to-transparent" />

      {/* CTA band */}
      <div className="relative border-b border-white/8">
        <div className="container-yuva py-12 md:py-14">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-yuva-red/[0.08] p-8 md:p-10">
              <div className="max-w-xl">
                <p className="text-[11px] uppercase tracking-[0.2em] text-yuva-red font-bold mb-3">
                  Make a difference
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight mb-3">
                  Your support changes lives across Mauritius &amp; India
                </h2>
                <p className="text-stone text-[15px] leading-relaxed">
                  Donate, volunteer, or partner with YUVA — every action builds a future where young
                  people thrive.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <Button href="/donate/give-a-gift">Donate Now</Button>
                <Button href="/join-us/volunteer-with-us" variant="outline-light">
                  Volunteer
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="container-yuva py-14 md:py-16 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-10 xl:gap-8">
          {footerColumns.map((col, i) => (
            <Reveal key={col.title} delay={i * 0.06}>
              <div className="min-w-0">
                <FooterHeading>{col.title}</FooterHeading>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[14px] text-stone hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.12}>
            <div className="min-w-0">
              <FooterHeading>Contact Info</FooterHeading>
              <ul className="space-y-4">
                <ContactRow icon={IconLocation}>YUVA Mauritius / YUVA India</ContactRow>
                <ContactRow icon={IconPhone}>
                  <a href="tel:+23052525556" className="hover:text-white transition-colors block">
                    +230 5252 5556
                  </a>
                  <a href="tel:+919819984575" className="hover:text-white transition-colors block mt-1">
                    +91 98199 84575
                  </a>
                </ContactRow>
                <ContactRow icon={IconEmail}>
                  <a href="mailto:secretariat@yuva.info" className="hover:text-white transition-colors break-all">
                    secretariat@yuva.info
                  </a>
                </ContactRow>
              </ul>
              <div className="flex items-center gap-1 mt-6">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.icon}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="p-2 text-stone hover:text-white transition-colors"
                  >
                    <SocialIcon icon={link.icon} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="min-w-0">
              <FooterHeading>Quick Links</FooterHeading>
              <ul className="space-y-2.5 text-[14px] text-stone">
                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/academy/school-of-leadership" className="hover:text-white transition-colors">Academy</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link href="/activism/2023-projects-update" className="hover:text-white transition-colors">Projects Update</Link></li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="border-t border-white/8 relative">
        <div className="container-yuva flex flex-col sm:flex-row items-center justify-between gap-4 py-6">
          <Link href="/" aria-label="YUVA Home">
            <Image
              src={IMAGES.logo}
              alt="YUVA"
              width={48}
              height={48}
              unoptimized
              className="h-10 w-10 object-contain opacity-95 hover:opacity-100 transition-opacity"
            />
          </Link>
          <p className="text-[12px] text-stone tracking-wide">
            © 2026 YUVA · All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
