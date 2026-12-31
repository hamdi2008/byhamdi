// Homepage copy — source of truth for section content. Projects themselves live in ./projects.
import { socials } from "./site";

export const hero = {
  headline: { before: "Building ", accent: "useful", after: " AI-powered products." },
  supporting: "I build products with AI and share how I do it on YouTube, from the first idea to shipped.",
  primaryCta: { label: "See everything I've built", href: "/projects" },
  secondaryCta: { label: "Watch me build", href: socials.youtube },
  products: { eyebrow: "Active products" },
};

export const latest = {
  eyebrow: "Latest build",
  note: "Anyone can add their masjid, event, class or business. It's free, with no account needed.",
};

export const building = {
  heading: { before: "Active ", accent: "products", after: "" },
  allLink: { label: "See all projects", href: "/projects" },
};

export const learn = {
  eyebrow: "Learn with me, free",
  headline: "Learn AI by watching me build.",
  description: "Every project here is built on camera. Watch the whole process on YouTube, then start your own with the free AI Opportunities Board.",
  primary: { label: "Free AI Opportunities Board", href: "https://ai.hamdim.workers.dev" },
  secondary: { label: "YouTube channel", href: socials.youtube },
  playlistsTitle: "Start with a playlist",
};

export const log = {
  eyebrow: "Build log",
  heading: { before: "One build at a ", accent: "time", after: "." },
};

export const about = {
  eyebrow: "About", heading: "Hi, I'm Hamdi", lead: { before: "I build ", accent: "useful", after: " products with AI and share how I do it, in public." },
  paragraphs: [
    "I'm a self-taught builder. I started teaching myself to code in 2021 with small practice projects, and today I use AI to turn ideas into real products people can use.",
    "I share the whole process on YouTube: the idea, the design, the build and the mistakes. If you're learning AI too, I hope watching helps you start your own.",
  ],
};
