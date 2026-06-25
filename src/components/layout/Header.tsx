"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IconChevron, IconClose, IconMenu } from "@/components/icons/LineIcons";
import { SocialIcon } from "@/components/icons/SocialIcons";
import { DONATE_NAV, IMAGES, MAIN_NAV, SOCIAL_LINKS, type NavGroup, type NavItem } from "@/lib/navigation";

function NavDropdown({ item, light }: { item: NavItem; light?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={item.href}
        className={`flex items-center gap-1 px-3.5 py-2 text-[15px] font-medium rounded-full transition-colors ${
          light
            ? "text-white/90 hover:text-white hover:bg-white/10"
            : "text-ink/75 hover:text-yuva-red hover:bg-yuva-red/[0.06]"
        }`}
      >
        {item.label}
        {item.children && (
          <IconChevron
            className={`w-3 h-3 opacity-50 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        )}
      </Link>
      <AnimatePresence>
        {item.children && open && (
          <motion.div
            className="absolute left-0 top-full z-50 min-w-[248px] pt-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="rounded-xl bg-white py-2 shadow-[0_16px_48px_-12px_rgba(28,26,24,0.18)] border border-stone/60 ring-1 ring-black/[0.03]">
              {item.children.map((child) =>
                "children" in child && child.children ? (
                  <NestedGroup key={child.label} group={child as NavGroup} />
                ) : (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="block px-4 py-2.5 text-[14px] text-ink/90 hover:bg-paper hover:text-yuva-red transition-colors"
                  >
                    {child.label}
                  </Link>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NestedGroup({ group }: { group: NavGroup }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={group.href}
        className="flex items-center justify-between px-4 py-2.5 text-[14px] font-medium text-ink/90 hover:bg-paper hover:text-yuva-red transition-colors"
      >
        {group.label}
        <IconChevron className="w-3 h-3 -rotate-90 opacity-40" />
      </Link>
      <AnimatePresence>
        {open && group.children && (
          <motion.div
            className="absolute left-full top-0 min-w-[228px] pl-2"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18 }}
          >
            <div className="rounded-xl bg-white py-2 shadow-lg border border-stone/60">
              {group.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="block px-4 py-2 text-[13px] text-ink/90 hover:bg-paper hover:text-yuva-red transition-colors"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DonateDropdown({ light }: { light?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={DONATE_NAV.href}
        className={`inline-flex items-center gap-2 px-6 py-2.5 text-[14px] font-semibold rounded-full transition-all duration-200 ${
          light
            ? "bg-yuva-red text-white hover:bg-yuva-red-dark shadow-[0_4px_20px_-4px_rgba(163,30,34,0.55)]"
            : "bg-yuva-red text-white hover:bg-yuva-red-dark shadow-[0_2px_12px_-2px_rgba(163,30,34,0.35)]"
        }`}
      >
        Donate
        <span aria-hidden="true">→</span>
      </Link>
      <AnimatePresence>
        {open && DONATE_NAV.children && (
          <motion.div
            className="absolute right-0 top-full z-50 min-w-[268px] pt-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="rounded-xl bg-white py-2 shadow-xl border border-stone/60">
              {DONATE_NAV.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="block px-4 py-2.5 text-[14px] text-ink/90 hover:bg-paper hover:text-yuva-red transition-colors"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    ...MAIN_NAV.map((item) => ({ label: item.label, href: item.href })),
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] bg-paper lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex items-center justify-between px-5 h-16 border-b border-stone/80 bg-white">
            <Link href="/" onClick={onClose} className="flex items-center gap-2.5" aria-label="YUVA Home">
              <Image
                src={IMAGES.logo}
                alt=""
                width={36}
                height={36}
                unoptimized
                className="h-9 w-9 object-contain"
                aria-hidden
              />
              <span className="font-display font-bold text-xl text-ink">YUVA</span>
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="text-ink p-2 rounded-full hover:bg-stone/50 transition-colors"
            >
              <IconClose />
            </button>
          </div>

          <nav className="overflow-y-auto px-5 py-6 pb-40" style={{ maxHeight: "calc(100vh - 4rem)" }}>
            <ul className="space-y-1">
              {links.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block py-3.5 font-display text-2xl text-ink border-b border-stone/60 hover:text-yuva-red transition-colors"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 space-y-3 text-[14px] text-slate">
              <a href="tel:+23052525556" className="block hover:text-yuva-red transition-colors">
                MU +230 5252 5556
              </a>
              <a href="tel:+919819984575" className="block hover:text-yuva-red transition-colors">
                IN +91 98199 84575
              </a>
              <a href="mailto:secretariat@yuva.info" className="block hover:text-yuva-red transition-colors">
                secretariat@yuva.info
              </a>
            </div>
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-5 bg-white border-t border-stone/80 space-y-4">
            <div className="flex items-center justify-center gap-1">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.icon}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="p-2.5 text-slate hover:text-yuva-red transition-colors"
                >
                  <SocialIcon icon={link.icon} className="w-5 h-5" />
                </a>
              ))}
            </div>
            <Link
              href="/donate/give-a-gift"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 py-3.5 bg-yuva-red text-white text-[15px] font-semibold rounded-full hover:bg-yuva-red-dark transition-colors"
            >
              Donate →
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const onHero = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-[60] transition-all duration-300 ${
          onHero
            ? "bg-transparent"
            : "bg-white/95 backdrop-blur-md border-b border-stone/70 shadow-[0_1px_0_rgba(28,26,24,0.05)]"
        }`}
      >
        {/* Brand accent line — visible when scrolled */}
        <div
          className={`h-0.5 bg-yuva-red transition-opacity duration-300 ${onHero ? "opacity-0" : "opacity-100"}`}
          aria-hidden="true"
        />

        <div className="container-yuva">
          <div className="flex items-center justify-between h-16 lg:h-[4.25rem] gap-6">
            {/* Logo */}
            <Link href="/" className="shrink-0 flex items-center gap-3 group" aria-label="YUVA Home">
              <Image
                src={IMAGES.logo}
                alt=""
                width={40}
                height={40}
                priority
                unoptimized
                aria-hidden
                className={`h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-105 ${
                  onHero ? "drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]" : ""
                }`}
              />
              <div className="flex flex-col leading-none">
                <span
                  className={`font-display font-bold text-xl tracking-tight ${
                    onHero ? "text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]" : "text-ink"
                  }`}
                >
                  YUVA
                </span>
                <span
                  className={`hidden sm:block text-[10px] uppercase tracking-[0.18em] font-semibold mt-1 ${
                    onHero ? "text-white/60" : "text-slate"
                  }`}
                >
                  Mauritius &amp; India
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-0.5 ml-auto" aria-label="Main navigation">
              {MAIN_NAV.map((item) => (
                <NavDropdown key={item.label} item={item} light={onHero} />
              ))}
            </nav>

            <div className="hidden lg:block shrink-0">
              <DonateDropdown light={onHero} />
            </div>

            <button
              type="button"
              className={`lg:hidden p-2.5 rounded-full transition-colors ${
                onHero ? "text-white hover:bg-white/15" : "text-ink hover:bg-stone/60"
              }`}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <IconMenu />
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
