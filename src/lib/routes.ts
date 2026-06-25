export type SectionKey =
  | "about-us"
  | "activism"
  | "academy"
  | "blog"
  | "join-us"
  | "donate"
  | "contact";

export interface PageMeta {
  path: string;
  title: string;
  section: SectionKey;
  sectionLabel: string;
}

export const SECTION_LABELS: Record<SectionKey, string> = {
  "about-us": "ABOUT US",
  activism: "ACTIVISM",
  academy: "ACADEMY",
  blog: "BLOG",
  "join-us": "JOIN US",
  donate: "DONATE",
  contact: "CONTACT",
};

export const PAGES: PageMeta[] = [
  // About Us
  { path: "/about-us/our-focus", title: "Our Focus", section: "about-us", sectionLabel: "ABOUT US" },
  { path: "/about-us/our-belief", title: "Our Belief", section: "about-us", sectionLabel: "ABOUT US" },
  { path: "/about-us/our-history", title: "Our History", section: "about-us", sectionLabel: "ABOUT US" },
  { path: "/about-us/our-logo", title: "Our Logo", section: "about-us", sectionLabel: "ABOUT US" },
  { path: "/about-us/administration/organigram", title: "Organigram", section: "about-us", sectionLabel: "ABOUT US" },
  { path: "/about-us/administration/executive-body", title: "Executive Body", section: "about-us", sectionLabel: "ABOUT US" },
  { path: "/about-us/policies-frameworks", title: "Policies & Frameworks", section: "about-us", sectionLabel: "ABOUT US" },
  { path: "/about-us/awards-recognitions", title: "Awards & Recognitions", section: "about-us", sectionLabel: "ABOUT US" },
  { path: "/about-us/testimonials", title: "Testimonials", section: "about-us", sectionLabel: "ABOUT US" },

  // Activism — YUVA Mauritius districts
  { path: "/activism/yuva-mauritius/black-river", title: "Black River", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/yuva-mauritius/flacq", title: "Flacq", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/yuva-mauritius/grand-port", title: "Grand Port", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/yuva-mauritius/moka", title: "Moka", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/yuva-mauritius/pamplemousses", title: "Pamplemousses", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/yuva-mauritius/plaines-wilhems", title: "Plaines Wilhems", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/yuva-mauritius/port-louis", title: "Port Louis", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/yuva-mauritius/riviere-du-rempart", title: "Rivière du Rempart", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/yuva-mauritius/savanne", title: "Savanne", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/yuva-mauritius/rodrigues-island", title: "Rodrigues Island", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/poverty-mauritius/facts-figures", title: "Facts & Figures", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/poverty-mauritius/is-poverty-solvable", title: "Is Mauritian Poverty Solvable?", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/yuva-india", title: "YUVA India", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/poverty-india/facts-figures", title: "Facts & Figures", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/mauritius-youth-parliament", title: "Mauritius Youth Parliament", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/ongoing-projects/education", title: "Education", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/ongoing-projects/health", title: "Health", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/ongoing-projects/empowerment", title: "Empowerment", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/ongoing-projects/employment", title: "Employment", section: "activism", sectionLabel: "ACTIVISM" },
  { path: "/activism/2023-projects-update", title: "2023 Projects Update", section: "activism", sectionLabel: "ACTIVISM" },

  // Academy
  { path: "/academy/school-of-leadership", title: "School of Leadership", section: "academy", sectionLabel: "ACADEMY" },
  { path: "/academy/school-of-entrepreneurship", title: "School of Entrepreneurship", section: "academy", sectionLabel: "ACADEMY" },
  { path: "/academy/school-of-humanities", title: "School of Humanities", section: "academy", sectionLabel: "ACADEMY" },
  { path: "/academy/school-of-robotics", title: "School of Robotics", section: "academy", sectionLabel: "ACADEMY" },
  { path: "/academy/remedial-classes", title: "Remedial Classes for Secondary Students", section: "academy", sectionLabel: "ACADEMY" },

  // Blog
  { path: "/blog", title: "Blog", section: "blog", sectionLabel: "BLOG" },

  // Join Us
  { path: "/join-us/work-for-us", title: "Work for Us", section: "join-us", sectionLabel: "JOIN US" },
  { path: "/join-us/intern-for-us", title: "Intern for Us", section: "join-us", sectionLabel: "JOIN US" },
  { path: "/join-us/volunteer-with-us", title: "Volunteer with Us", section: "join-us", sectionLabel: "JOIN US" },
  { path: "/join-us/propose-an-idea", title: "Propose an Idea", section: "join-us", sectionLabel: "JOIN US" },

  // Donate
  { path: "/donate/give-a-gift", title: "Give a Gift", section: "donate", sectionLabel: "DONATE" },
  { path: "/donate/sponsor-a-childs-education", title: "Sponsor a Child's Education", section: "donate", sectionLabel: "DONATE" },
  { path: "/donate/donate-your-clothes", title: "Donate Your Clothes", section: "donate", sectionLabel: "DONATE" },
  { path: "/donate/make-a-christmas-donation", title: "Make a Christmas Donation", section: "donate", sectionLabel: "DONATE" },

  // Contact
  { path: "/contact", title: "Contact Us", section: "contact", sectionLabel: "CONTACT" },
];

export function getPageMeta(path: string): PageMeta | undefined {
  const normalized = path.endsWith("/") && path.length > 1 ? path.slice(0, -1) : path;
  return PAGES.find((p) => p.path === normalized);
}

export function titleFromSlug(section: SectionKey, slug?: string[]): { title: string; sectionLabel: string } {
  const path = slug?.length ? `/${section}/${slug.join("/")}` : `/${section}`;
  const meta = getPageMeta(path);
  if (meta) return { title: meta.title, sectionLabel: meta.sectionLabel };
  const label = SECTION_LABELS[section];
  const fallbackTitle = slug?.length
    ? slug[slug.length - 1].replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : label.replace(/\b\w/g, (c) => c.toLowerCase()).replace(/^\w/, (c) => c.toUpperCase());
  return { title: fallbackTitle, sectionLabel: label };
}
