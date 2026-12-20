// All site copy lives here. Edit this file to update the site.
// House rules: no em-dashes, no invented facts.

export const profile = {
  name: "Jeff Pan",
  role: "Engineering Manager and Head of AI Development",
  company: "Quantum Compliance",
  location: "Ann Arbor, Michigan",
  links: {
    email: "jeffcpan@gmail.com",
    linkedin: "https://www.linkedin.com/in/jeffrey-pan2",
    github: "https://github.com/jeffcpan",
    resume: "/Jeff_Pan_Resume.pdf",
  },
};

export type Chapter = {
  id: string;
  seal: string; // Chinese numeral on the chapter seal
  label: string; // short name in the chapter rail
  image: string; // base name in /public/art (-full.webp and -sm.webp)
  alt: string;
  focus: string; // object-position, keeps the subject in frame on phones
  zoomTo: string; // transform-origin for the exit push-in
  side: "left" | "right" | "bottom";
  mist: string; // color of the transition mist leaving this chapter
  dark?: boolean; // light text over a dark scene
  kicker: string;
  title: string;
  body: string[];
  link?: { href: string; label: string };
  stats?: { value: string; label: string }[];
};

export const chapters: Chapter[] = [
  {
    id: "dawn",
    seal: "一",
    label: "Dawn",
    image: "dawn",
    alt: "Ink-wash painting of a cast-iron pan steaming on a stove at dawn, mist drifting out an open window toward a small town",
    focus: "62% 50%",
    zoomTo: "58% 30%",
    side: "left",
    mist: "#efe9de",
    kicker: "Ann Arbor, Michigan",
    title: "Hi, I'm Jeff.",
    body: [
      "Engineering Manager and Head of AI Development at Quantum Compliance.",
      "I build software for the people closest to me first, then for everyone else. Scroll to follow a day from the first pan on the stove to the town at night.",
    ],
  },
  {
    id: "pan-seared",
    seal: "二",
    label: "Pan Seared",
    image: "street",
    alt: "Ink-wash painting of brick storefronts with glowing windows on a misty main street at golden hour",
    focus: "28% 50%",
    zoomTo: "40% 35%",
    side: "right",
    mist: "#f1e4c8",
    kicker: "Chapter two · The street",
    title: "Pan Seared",
    body: [
      "My running scorecard for every restaurant, bar, cafe and food truck in Ann Arbor, scored out of 10 under one published method.",
      "Next.js with an embedded Sanity studio for reviews, a MapLibre map synced to the ratings, and community scores with sign-in, rate limits and moderation on Supabase.",
    ],
    link: { href: "https://pan-seared.vercel.app", label: "Visit Pan Seared" },
  },
  {
    id: "recipe-app",
    seal: "三",
    label: "Recipe App",
    image: "kitchen",
    alt: "Ink-wash painting of a quiet kitchen counter with a tablet on a stand, a bowl, chopsticks and a steaming clay pot",
    focus: "78% 50%",
    zoomTo: "76% 55%",
    side: "left",
    mist: "#ece9e2",
    kicker: "Chapter three · Mom's kitchen",
    title: "Recipe App",
    body: [
      "Built first for my mom, who cooks from a tablet on a stand and compares three or four versions of every dish.",
      "Paste a website or YouTube link in English or Chinese and AI turns it into a structured recipe. Mark the version you actually cooked, so next time the answer is one tap away.",
    ],
    link: { href: "https://recipe-app-nine-livid.vercel.app", label: "Open Recipe App" },
  },
  {
    id: "viddle",
    seal: "四",
    label: "Viddle",
    image: "screens",
    alt: "Ink-wash painting of glowing screens on a misty wall, each showing a different landscape",
    focus: "22% 50%",
    zoomTo: "30% 50%",
    side: "right",
    mist: "#e4e6e3",
    kicker: "Chapter four · Dusk",
    title: "Viddle",
    body: [
      "A daily game: watch seven videos and guess which ones are AI-generated.",
      "An automated pipeline discovers, clips and fact-checks each day's set, so the puzzle refreshes without anyone touching it.",
    ],
    link: { href: "https://viddle-kecy.vercel.app", label: "Play today's Viddle" },
  },
  {
    id: "work",
    seal: "五",
    label: "AI at work",
    image: "office",
    alt: "Ink-wash painting of an office at dusk, paper notes drifting through the air into neat columns on a wall",
    focus: "70% 50%",
    zoomTo: "50% 45%",
    side: "left",
    mist: "#d9dde0",
    kicker: "Chapter five · Evening at the office",
    title: "Making AI how a team works",
    body: [
      "At Quantum Compliance I wrote the standards for AI-assisted development and took them to five offices in the US, China and Taiwan, with code quality and security as the guardrails.",
    ],
    stats: [
      { value: "2x", label: "engineering velocity" },
      { value: "~50", label: "people trained" },
      { value: "2 wks", label: "for a QA suite scoped at a year" },
    ],
  },
  {
    id: "night",
    seal: "六",
    label: "Night",
    image: "night",
    alt: "Ink-wash painting of a small college town at night beside a river, a clock tower and lit windows reflected in the water",
    focus: "60% 40%",
    zoomTo: "50% 50%",
    side: "bottom",
    mist: "#1d2530",
    dark: true,
    kicker: "Chapter six · Ann Arbor at night",
    title: "Pull up a chair.",
    body: [
      "Below is the full menu of things I've built, and the path that led here.",
    ],
  },
];

export type Course = {
  course: string;
  name: string;
  summary: string;
  detail: string;
  stack: string[];
  url?: string;
};

export const menu: Course[] = [
  {
    course: "Amuse-bouche",
    name: "Viddle",
    summary: "A daily game of AI or real, seven videos at a time.",
    detail: "Scripts discover candidate clips, trim them and check sources with Claude before each day goes live; GitHub Actions re-clips on a schedule.",
    stack: ["React", "TypeScript", "Vite", "Supabase", "Claude API", "GitHub Actions"],
    url: "https://viddle-kecy.vercel.app",
  },
  {
    course: "First course",
    name: "Recipe App",
    summary: "English and Chinese recipes, imported by AI, built for Mom's kitchen tablet.",
    detail: "An installable PWA. Imports read schema.org recipe data first and fall back to Claude for pages and YouTube videos without it. Each person's library is private under row level security.",
    stack: ["React", "TypeScript", "Vite PWA", "Supabase", "Claude API", "Tailwind"],
    url: "https://recipe-app-nine-livid.vercel.app",
  },
  {
    course: "Second course",
    name: "Pan Seared",
    summary: "Every Ann Arbor restaurant, scored out of 10.",
    detail: "Reviews written in an embedded Sanity studio, a ratings list synced to a MapLibre map on OpenStreetMap tiles, and community ratings with abuse controls and an admin moderation queue.",
    stack: ["Next.js", "TypeScript", "Sanity", "Supabase Auth", "MapLibre"],
    url: "https://pan-seared.vercel.app",
  },
  {
    course: "Main",
    name: "AI development at Quantum Compliance",
    summary: "Company-wide standards for AI and LLM-assisted development, adopted across five offices.",
    detail: "Engineering velocity more than doubled and technical debt that had lasted five years was cleared. An automated QA suite scoped at about a year shipped in two weeks, with Playwright and LLM-generated test cases in CI.",
    stack: ["Playwright", "GitHub Actions", "Angular", "Java", "Claude"],
  },
  {
    course: "Side",
    name: "Ticket AI",
    summary: "Client feedback in, organized product work out.",
    detail: "Turns raw feedback into Jira tickets and Confluence pages and merges similar requests. An internal tool, so there is no public demo.",
    stack: ["Claude API", "Jira", "Confluence", "Netlify Functions"],
  },
  {
    course: "Dessert",
    name: "Panoramic AI",
    summary: "The marketing site for Panoramic AI.",
    detail: "A Next.js site deployed on Vercel.",
    stack: ["Next.js", "TypeScript", "Vercel"],
    url: "https://panoramic-ai-website.vercel.app",
  },
];

export const path = [
  { seal: "教", year: "2009", title: "Teacher", text: "Math and reading instructor at Kumon for twelve years." },
  { seal: "客", year: "2019", title: "Hospitality", text: "B.A. in Hospitality, National Louis University." },
  { seal: "學", year: "2023", title: "Computer science", text: "Master of Computer Science, Arizona State, Big Data concentration." },
  { seal: "碼", year: "2023", title: "Engineer", text: "Full-stack engineer on an enterprise EHS compliance platform." },
  { seal: "服", year: "2024", title: "Client services", text: "Director of Client Services, 10+ enterprise rollouts." },
  { seal: "領", year: "2025", title: "Lead", text: "Engineering Manager and Head of AI Development." },
];
