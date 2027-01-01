// Every project on the site, in one place. To add a new build, add one entry here:
// it shows on /projects in its group, and on the homepage if it is "building".
// Images live in public/projects/ (1200×750 screenshots).

export type ProjectGroup = "building" | "also-built" | "tools" | "earlier";
/** New = just shipped · Active = live and still improving · Complete = live and finished · Retired = offline. */
export type ProjectStatus = "New" | "Active" | "Complete" | "Retired";

export type Project = {
  id: string;
  name: string;
  /** One line: what it does, in plain words. */
  description: string;
  group: ProjectGroup;
  status: ProjectStatus;
  /** When it was first built, shown as "Dec 2026". */
  started: string;
  /** Day of that month, so the build log can order builds from the same month. */
  startedDay?: number;
  /** Short "made with" line. */
  builtWith: string;
  image: string;
  links: {
    /** Live app or tool. */
    try?: string;
    /** App Store page. */
    iphone?: string;
    /** Public GitHub repo. Private code gets no link. */
    code?: string;
    /** YouTube video or playlist where she builds it. */
    watch?: string;
  };
  /** What's inside, for products with several parts. */
  features?: { name: string; text: string }[];
  /** Label for the main link, if not "Try it". */
  tryLabel?: string;
  /** Label for the YouTube link, if not "Watch the build". */
  watchLabel?: string;
};

const yt = {
  buildathon: "https://www.youtube.com/playlist?list=PLY8sCh_xTZ5s",
  season1: "https://www.youtube.com/playlist?list=PLDMz1d35aKRI",
  halalCourse: "https://www.youtube.com/playlist?list=PLFWHJOv-44kY",
  buildShip: "https://www.youtube.com/playlist?list=PLaX4fGx--Pfs",
  aiBoardBuild: "https://youtu.be/qlX0yOclK5w",
};

export const projects: Project[] = [
  {
    id: "mnmuslim",
    name: "MNMuslim",
    description: "Find what you need as a Muslim in Minnesota, near you, without having to ask around.",
    features: [
      { name: "Eat", text: "Halal restaurants, groceries, sweets and catering" },
      { name: "Pray", text: "Masajid near you, with Jumu'ah times" },
      { name: "Events", text: "Lectures, sisters' events, bazaars and fundraisers" },
      { name: "Learn", text: "Classes and schools" },
      { name: "Shop", text: "Shops, services and home businesses" },
      { name: "Support", text: "Give help, or get help" },
      { name: "Ramadan", text: "A calendar of what's planned across Minnesota" },
    ],
    group: "building",
    status: "New",
    started: "Dec 2026",
    builtWith: "Claude Code · Next.js · Supabase",
    image: "/projects/mnmuslim-new.webp",
    links: { try: "https://mnmuslim.com" },
  },
  {
    id: "hilal-season",
    name: "Hilal Season",
    description: "Prepare for Ramadan in Rajab and Sha'ban, give it your best, and keep what you built after Eid.",
    group: "building",
    status: "New",
    started: "Dec 2026",
    builtWith: "Claude Code · JavaScript · Supabase",
    image: "/projects/hilal-season.webp",
    links: { try: "https://hamdi2008.github.io/ramadan-season/", iphone: "https://apps.apple.com/us/app/hilal-season/id6849745682", watch: yt.buildathon },
  },
  {
    id: "mnhalal",
    name: "MNHalal",
    description: "Find halal restaurants, markets, bakeries, caterers and more across Minnesota.",
    group: "building",
    status: "Active",
    started: "May 2026",
    builtWith: "Claude Code · Next.js · Supabase",
    image: "/projects/mnhalal-new.webp",
    links: { try: "https://mnhalal.com" },
  },
  {
    id: "life-in-views",
    name: "Life in Views",
    description: "Plan your life across every area, track your progress, and see where you've been, from today to the long term.",
    group: "building",
    status: "Active",
    started: "Jul 2026",
    builtWith: "Claude Code · Next.js · Supabase",
    image: "/projects/life-in-views.webp",
    links: { try: "https://lifeinviews.com" },
  },
  {
    id: "mn-somalis",
    name: "MN Somalis",
    description: "Who Somali Minnesotans are: the facts, from public data. Free for the community.",
    group: "also-built",
    status: "Complete",
    started: "Jul 2026",
    builtWith: "Claude Code · Next.js",
    image: "/projects/mn-somalis.webp",
    links: { try: "https://mnsomalis.com", code: "https://github.com/hamdi2008/mnsomalis" },
  },
  {
    id: "spelling-app",
    name: "Spelling App",
    description: "Ten words a day, read aloud. Built start to finish on YouTube, and I still use it every day.",
    group: "also-built",
    status: "Complete",
    started: "Nov 2026",
    builtWith: "Claude Code · HTML · GitHub Pages",
    image: "/projects/spelling-app.webp",
    links: { try: "https://hamdi2008.github.io/spelling-app/", code: "https://github.com/hamdi2008/spelling-app", watch: yt.season1 },
  },
  {
    id: "money-ban-guide",
    name: "Money Ban Guide",
    description: "The US ban on sending money to Somalia, explained simply in English and Somali: what's blocked, what's allowed, and the official sources.",
    group: "tools",
    status: "New",
    started: "Dec 2026",
    startedDay: 31,
    builtWith: "Claude artifact",
    image: "/projects/money-ban-guide.webp",
    links: { try: "https://claude.ai/artifact/8m1FMpedrYYviWHejthWvb" },
    tryLabel: "Read the guide",
  },
  {
    id: "ai-board",
    name: "AI Opportunities Board",
    description: "AI fellowships, internships, paid work and grants you can apply to now, plus free courses if you're new to AI.",
    group: "tools",
    status: "Active",
    started: "Dec 2026",
    builtWith: "Claude artifact · updated every week",
    image: "/projects/ai-board-new.webp",
    links: { try: "https://ai.hamdim.workers.dev", watch: yt.aiBoardBuild },
  },
  {
    id: "halal-investing",
    name: "Halal Investing Resources",
    description: "The tools I use to invest the halal way, in the same 4 steps as my free YouTube course.",
    group: "tools",
    status: "Complete",
    started: "Nov 2026",
    builtWith: "Claude artifact",
    image: "/projects/halal-investing.webp",
    links: { try: "https://claude.ai/artifact/VmeD4mBvbbFpYx7h63dZTk", watch: yt.halalCourse },
    watchLabel: "Watch the course",
  },
  {
    id: "fursah-house",
    name: "Fursah House",
    description: "Where founders and opportunities meet: founder profiles, open opportunities and a full moderation system.",
    group: "earlier",
    status: "Retired",
    started: "Nov 2026",
    builtWith: "Claude Code · Next.js · Supabase",
    image: "/projects/fursah-house.webp",
    links: { code: "https://github.com/hamdi2008/Fursah-House" },
  },
];

export const groups: { id: ProjectGroup; title: string; accent: string; intro: string }[] = [
  { id: "building", title: "Active ", accent: "products", intro: "Live, and I keep improving them." },
  { id: "also-built", title: "Also ", accent: "built", intro: "Finished and still live, for anyone who needs them." },
  { id: "tools", title: "Free ", accent: "tools", intro: "Smaller things I made with AI and keep up to date." },
  { id: "earlier", title: "Earlier ", accent: "builds", intro: "Retired projects. Each one taught me something I use today." },
];

export const latestBuild = projects.find((p) => p.id === "mnmuslim")!;
export const buildingNow = projects.filter((p) => p.group === "building" && p.id !== latestBuild.id);
export const youtubePlaylists = [
  { label: "Ramadan Buildathon: 7 days of building with Claude", href: yt.buildathon },
  { label: "Build With Me (Season 1): idea to shipped app", href: yt.season1 },
  { label: "Build & Ship with AI", href: yt.buildShip },
];

/** The build log: when each project started, newest first, plus where it began. */
const startDate = (p: Project) => new Date(`${p.startedDay ?? 1} ${p.started}`).getTime();
export const buildLog = [...projects]
  .sort((a, b) => startDate(b) - startDate(a))
  .map((p) => ({ when: p.started, what: p.name, status: p.status, href: `/projects#${p.id}` }));
export const buildLogStart = { when: "2021", what: "Started teaching myself to code: 50+ small practice projects" };
