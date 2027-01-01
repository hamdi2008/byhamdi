// Site-wide config shared across the current homepage and future pages
// (products, writing, newsletter, services). Edit copy here, not in components.

export const brand = {
  name: "By Hamdi",
  wordmarkPrefix: "By",
  wordmarkName: "Hamdi",
  description: "Hamdi Mohamud builds useful AI-powered products and shares how on YouTube.",
};

export const taglineWords = [
  { text: "Build", accentColor: "orange" as const },
  { text: "Learn", accentColor: "purple" as const },
  { text: "Share", accentColor: "orange" as const },
];

export const contact = { email: "hello@byhamdi.com", ctaLabel: "Contact" };
export const nav = {
  links: [
    { label: "Projects", href: "/projects" },
    { label: "YouTube", href: "https://www.youtube.com/@HamdiMohamudOfficial" },
    { label: "About", href: "/#about" },
  ],
  contact: { label: "Contact", href: `mailto:${contact.email}` },
};

export const socials = {
  youtube: "https://www.youtube.com/@HamdiMohamudOfficial",
  github: "https://github.com/hamdi2008",
  x: "https://x.com/hamdimahmuud",
  instagram: "https://www.instagram.com/hamdimohamud_",
  claude: "https://claude.ai/u/hamdimohamud",
  linkedin: "https://www.linkedin.com/in/hamdi-hassan-ai/",
};

export const productLinks = [
  { label: "MNMuslim", href: "https://mnmuslim.com" },
  { label: "Hilal Season", href: "https://hamdi2008.github.io/ramadan-season/" },
  { label: "MNHalal", href: "https://mnhalal.com" },
  { label: "Life in Views", href: "https://lifeinviews.com" },
];

export const footerNav = {
  products: [...productLinks, { label: "All projects", href: "/projects" }],
  learn: [
    { label: "Money Ban Guide", href: "https://claude.ai/artifact/8m1FMpedrYYviWHejthWvb" },
    { label: "AI Opportunities Board", href: "https://ai.hamdim.workers.dev" },
    { label: "My Claude artifacts", href: socials.claude },
    { label: "YouTube", href: socials.youtube },
  ],
  follow: [
    { label: "X / Twitter", href: socials.x },
    { label: "Instagram", href: socials.instagram },
    { label: "GitHub", href: socials.github },
  ],
  connect: [
    { label: "Email", href: `mailto:${contact.email}` },
    { label: "LinkedIn", href: socials.linkedin },
    { label: "Domains for sale", href: "/domains" },
  ],
};

export const footer = { description: "Building useful products with AI. Sharing how I do it.", copyright: `© ${new Date().getFullYear()} By Hamdi`, madeIn: "Made in Minnesota" };
