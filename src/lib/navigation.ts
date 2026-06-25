export interface NavChild {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  href: string;
  children?: NavChild[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavGroup[];
}

export const MAIN_NAV: NavItem[] = [
  {
    label: "About Us",
    href: "/about-us/our-focus",
    children: [
      { label: "Our Focus", href: "/about-us/our-focus" },
      { label: "Our Belief", href: "/about-us/our-belief" },
      { label: "Our History", href: "/about-us/our-history" },
      { label: "Our Logo", href: "/about-us/our-logo" },
      {
        label: "Administration",
        href: "/about-us/administration/organigram",
        children: [
          { label: "Organigram", href: "/about-us/administration/organigram" },
          { label: "Executive Body", href: "/about-us/administration/executive-body" },
        ],
      },
      { label: "Policies & Frameworks", href: "/about-us/policies-frameworks" },
      { label: "Awards & Recognitions", href: "/about-us/awards-recognitions" },
      { label: "Testimonials", href: "/about-us/testimonials" },
    ],
  },
  {
    label: "Activism",
    href: "/activism/yuva-mauritius/port-louis",
    children: [
      {
        label: "YUVA Mauritius",
        href: "/activism/yuva-mauritius/port-louis",
        children: [
          { label: "Black River", href: "/activism/yuva-mauritius/black-river" },
          { label: "Flacq", href: "/activism/yuva-mauritius/flacq" },
          { label: "Grand Port", href: "/activism/yuva-mauritius/grand-port" },
          { label: "Moka", href: "/activism/yuva-mauritius/moka" },
          { label: "Pamplemousses", href: "/activism/yuva-mauritius/pamplemousses" },
          { label: "Plaines Wilhems", href: "/activism/yuva-mauritius/plaines-wilhems" },
          { label: "Port Louis", href: "/activism/yuva-mauritius/port-louis" },
          { label: "Rivière du Rempart", href: "/activism/yuva-mauritius/riviere-du-rempart" },
          { label: "Savanne", href: "/activism/yuva-mauritius/savanne" },
          { label: "Rodrigues Island", href: "/activism/yuva-mauritius/rodrigues-island" },
        ],
      },
      {
        label: "Poverty in Mauritius",
        href: "/activism/poverty-mauritius/facts-figures",
        children: [
          { label: "Facts & Figures", href: "/activism/poverty-mauritius/facts-figures" },
          { label: "Is Mauritian Poverty Solvable?", href: "/activism/poverty-mauritius/is-poverty-solvable" },
        ],
      },
      { label: "YUVA India", href: "/activism/yuva-india" },
      {
        label: "Poverty in India",
        href: "/activism/poverty-india/facts-figures",
        children: [{ label: "Facts & Figures", href: "/activism/poverty-india/facts-figures" }],
      },
      { label: "Mauritius Youth Parliament", href: "/activism/mauritius-youth-parliament" },
      {
        label: "Ongoing Projects",
        href: "/activism/ongoing-projects/education",
        children: [
          { label: "Education", href: "/activism/ongoing-projects/education" },
          { label: "Health", href: "/activism/ongoing-projects/health" },
          { label: "Empowerment", href: "/activism/ongoing-projects/empowerment" },
          { label: "Employment", href: "/activism/ongoing-projects/employment" },
        ],
      },
      { label: "2023 Projects Update", href: "/activism/2023-projects-update" },
    ],
  },
  {
    label: "Academy",
    href: "/academy/school-of-leadership",
    children: [
      { label: "School of Leadership", href: "/academy/school-of-leadership" },
      { label: "School of Entrepreneurship", href: "/academy/school-of-entrepreneurship" },
      { label: "School of Humanities", href: "/academy/school-of-humanities" },
      { label: "School of Robotics", href: "/academy/school-of-robotics" },
      { label: "Remedial Classes for Secondary Students", href: "/academy/remedial-classes" },
    ],
  },
  { label: "Blog", href: "/blog" },
  {
    label: "Join Us",
    href: "/join-us/volunteer-with-us",
    children: [
      { label: "Work for Us", href: "/join-us/work-for-us" },
      { label: "Intern for Us", href: "/join-us/intern-for-us" },
      { label: "Volunteer with Us", href: "/join-us/volunteer-with-us" },
      { label: "Propose an Idea", href: "/join-us/propose-an-idea" },
    ],
  },
];

export const DONATE_NAV: NavGroup = {
  label: "Donate",
  href: "/donate/give-a-gift",
  children: [
    { label: "Give a Gift", href: "/donate/give-a-gift" },
    { label: "Sponsor a Child's Education", href: "/donate/sponsor-a-childs-education" },
    { label: "Donate Your Clothes", href: "/donate/donate-your-clothes" },
    { label: "Make a Christmas Donation", href: "/donate/make-a-christmas-donation" },
  ],
};

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/yuva.info", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/yuva.info", icon: "instagram" },
  { label: "X", href: "https://twitter.com/yuva_info", icon: "x" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/yuva-info", icon: "linkedin" },
  { label: "YouTube", href: "https://www.youtube.com/@yuva-info", icon: "youtube" },
] as const;

export const IMAGES = {
  logo: "https://i0.wp.com/yuva.info/wp-content/uploads/2024/07/about-us.png?fit=120%2C120&ssl=1",
  hero: "/images/hero.jpg",
  mission: "https://yuva.info/wp-content/uploads/2024/06/21664.jpg",
  causeEducation: "https://yuva.info/wp-content/uploads/2024/06/Sponsor-a-Childs-Education.jpg",
  causeClothes: "https://yuva.info/wp-content/uploads/2024/06/2150756275.jpg",
  causeChristmas: "https://yuva.info/wp-content/uploads/2024/06/289372.jpg",
  eventFeatured: "https://yuva.info/wp-content/uploads/2024/06/2150951379.jpg",
  article1:
    "https://yuva.info/wp-content/uploads/2026/06/team-mauritius-2026-meets-team-north-macedonia-in-a-powerful-first-global-cultural-exchange-28.jpg",
  article2:
    "https://yuva.info/wp-content/uploads/2026/05/team-mauritius-2026-is-formed-yuvas-young-robotics-team-begins-its-road-to-incheon.jpg",
  article3:
    "https://yuva.info/wp-content/uploads/2026/05/beyond-policy-talk-yuva-at-the-world-bank-cso-roundtable-1.jpg",
  article4:
    "https://yuva.info/wp-content/uploads/2026/05/from-port-louis-to-incheon-first-global-mauritius-begins-its-2026-robotics-journey-5.jpg",
  article5:
    "https://yuva.info/wp-content/uploads/2026/05/how-yuva-mauritius-helped-women-home-based-workers-step-into-growth.JPG",
  article6:
    "https://yuva.info/wp-content/uploads/2026/03/ChatGPT-Image-Mar-30-2026-05_51_10-PM.png",
} as const;
