import profile from "./profile.png";
import og_image from "./og_image.png";
import google_seo_image from "./seo_thumbnail_haris.png";

export const person = {
  name: "Haris Amjad",
  copyrightYear: new Date().getFullYear(),
  location: "Islamabad, open to remote and contract work",
  email: "info@theharisamjad.com",
  phone: "+92 333 6610199",
  phoneHref: "tel:+923336610199",
  resume:
    "https://docs.google.com/document/d/1vpr6HTMBLcIuFqF2PzaKUOWN_jIo-WIEJA7SM6fETQo/edit?usp=sharing",
  linkedin: "https://www.linkedin.com/in/theharisamjad/",
  github: "https://github.com/theharisamjad",
  photo: profile,
};

export const hero = {
  lines: ["I take apps from", "idea or AI draft", "to the app stores."],
  lead: "Senior full-stack engineer, React Native first. I build the app and the backend behind it, and I've shipped for teams in the US, the UAE, Nigeria, Chile and Pakistan.",
  primary: "Get a free App Check",
  secondary: "See packages and prices",
};

export const workIntro = {
  title:
    "12+ apps shipped. Here are a few, from a Dubai trading app to a restaurant POS running in Islamabad.",
  hint: "Tap an icon to see what I did and what changed.",
};

/*
 * The featured products, in the order they appear on the phone and in the table.
 * `notification` is the best result: shown in the phone banner and the table.
 * To use a real app icon, add `icon: "/icons/<file>.png"`; otherwise a
 * letter tile in `color` is drawn.
 */
export const products = [
  {
    id: "samu",
    name: "SAMU",
    letter: "S",
    color: "#04FB31",
    ink: "#000501",
    icon: "/icons/samu.svg",
    role: "Full Stack Developer (Mobile & Web)",
    where: "Nigeria, remote",
    when: "Dec 2025 to Oct 2026",
    description:
      "A delivery app in Abuja for food, groceries, pharmacy items and parcels from places nearby.",
    notification: "Upgraded to React Native 0.84 and the New Architecture",
    results: [
      "Led a 4-phase upgrade from React Native 0.72 to 0.84, ending on the New Architecture",
      "Moved storage from AsyncStorage to MMKV for about 10x faster reads and writes",
      "Removed Android ANR crashes from startup",
      "Built live order tracking, Paystack payments and wallet checkout",
    ],
    stack: [
      "React Native",
      "Node.js",
      "Express",
      "MongoDB",
      "MMKV",
      "Sentry",
      "Crashlytics",
    ],
    links: [
      {
        title: "App Store",
        href: "https://apps.apple.com/app/id6502410038",
      },
      {
        title: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.samuapp",
      },
      { title: "Website", href: "https://samuapp.com" },
    ],
  },
  {
    id: "xenia",
    name: "Xenia",
    letter: "X",
    color: "#320471",
    ink: "#FFFFFF",
    icon: "/icons/xenia.png",
    role: "Senior Mobile Application Developer",
    where: "US, remote",
    when: "",
    description:
      "An operations app for deskless teams in hospitality, senior living and education: tasks, work orders, maintenance and team chat in one place.",
    notification: "Shipped offline mode for frontline teams",
    results: [
      "Delivered the production app across multiple workspaces, with role-based access",
      "Built offline mode so staff can keep working without a stable connection",
      "Improved performance with leaner state management and better memory handling",
      "Kept the codebase in TypeScript strict mode, with ESLint, Prettier and code review",
    ],
    stack: ["React Native", "TypeScript", "ESLint", "Prettier"],
    links: [
      {
        title: "App Store",
        href: "https://apps.apple.com/app/id1605760701",
      },
      {
        title: "Website",
        href: "https://xenia.team",
      },
    ],
  },
  {
    id: "outpost",
    name: "Outpost POS",
    letter: "O",
    color: "#EC3013",
    icon: "/icons/outpost.svg",
    role: "Sole engineer",
    where: "Islamabad",
    when: "Jul 2026 to now",
    description:
      "Restaurant management software: orders, kitchen, stock, staff and tax bills in one Android app.",
    notification: "Live at Chicon restaurant",
    results: [
      "Offline-first tablet POS that syncs on reconnect",
      "Receipts and kitchen tickets on thermal printers, with every bill sent to PRA or FBR",
      "Stock deducted by recipe on every sale, safe under concurrent orders",
      "Staff attendance synced from ZKTeco biometric terminals",
    ],
    stack: [
      "NestJS",
      "PostgreSQL",
      "Drizzle ORM",
      "Supabase",
      "React Native",
      "SQLite",
      "React",
      "Vite",
    ],
    // TODO: add the Google Play link once it's public.
    links: [{ title: "Website", href: "https://theoutpostcloud.com" }],
  },
  {
    id: "fasset",
    name: "Fasset",
    letter: "F",
    color: "#5CC98F",
    ink: "#17181C",
    icon: "/icons/fasset.png",
    role: "Senior React Native Engineer",
    where: "Dubai",
    when: "Mar to Nov 2024",
    description:
      "A trading app for digital assets and tokenized real-world assets.",
    notification: "Retention up 20% after the redesign",
    results: [
      "1,000+ transactions a day at 95% uptime",
      "Retention up 20% and downloads up 15% after the redesign",
      "Onboarding task completion up 30%",
      "App performance up 35%, with 50+ Jest tests",
    ],
    stack: ["React Native", "Redux", "Jest"],
    links: [
      {
        title: "App Store",
        href: "https://apps.apple.com/us/app/fasset-buy-digital-assets/id1599893605",
      },
      {
        title: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.fasset.cashapp",
      },
    ],
  },
  {
    id: "reshopi",
    name: "Reshopi",
    letter: "R",
    color: "#5B5CF0",
    icon: "/icons/reshopi.jpg",
    role: "React Native/React JS Engineer, freelance",
    where: "Chile, remote",
    when: "Apr 2025 to Mar 2026",
    description: "A marketplace app for buying and selling products in Chile.",
    notification: "Launched in Chile on both stores",
    results: [
      "Released on the App Store and Google Play in Chile",
      "Location-based product discovery with dynamic shipping costs",
      "Web app deployed on S3 and CloudFront",
    ],
    stack: ["React Native", "React", "AWS S3", "CloudFront"],
    // The store listings were taken down (both 404 as of Dec 2026).
    links: [],
  },
  {
    id: "ecm",
    name: "ECM Central",
    letter: "E",
    color: "#22325E",
    icon: "/icons/ecm.png",
    role: "Lead Software Engineer (Mobile Apps), freelance",
    where: "US, remote",
    when: "Mar to Oct 2025",
    description:
      "A document scanning app that sends paper documents straight into a secure ECM Central portal.",
    notification: "From idea to both app stores",
    results: [
      "Took it from idea to App Store and Google Play release",
      "Sign-in with biometrics or OTP, and payment with Stripe or Apple Pay",
      "English and Spanish, light and dark modes",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Stripe"],
    links: [
      {
        title: "App Store",
        href: "https://apps.apple.com/us/app/ecm-central/id6746174660",
      },
      {
        title: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.ecmcentral.ecmmobile",
      },
    ],
  },
  {
    id: "graana",
    name: "Graana.com",
    letter: "G",
    color: "#EF5350",
    icon: "/icons/graana.png",
    role: "Mobile Application Developer (React Native)",
    where: "Islamabad",
    when: "Aug 2019 to Feb 2023",
    description:
      "Real estate apps for buying, renting and selling property in Pakistan.",
    notification: "3+ apps shipped to both stores",
    results: [
      "3+ apps shipped to both stores",
      "Data loading 30% faster after reworking the API layer",
      "A shared component library that cut development time by 40%",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Redux", "React Native Maps"],
    links: [
      {
        title: "App Store",
        href: "https://apps.apple.com/pk/app/graana-real-estate-portal/id1438849353",
      },
      {
        title: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.graanaapp",
      },
    ],
  },
  {
    id: "weather",
    name: "Weather World",
    letter: "W",
    color: "#F4C21B",
    ink: "#17181C",
    role: "Solo project",
    where: "Open source",
    when: "MIT License",
    description:
      "A weather app that searches any city and shows the forecast for the next three days.",
    notification: "Open source on GitHub",
    results: [
      "Open source on GitHub",
      "Runs live in the browser through Appetize",
    ],
    stack: ["React Native", "Expo", "Redux Toolkit", "React Native Paper"],
    links: [
      {
        title: "Try it in the browser",
        href: "https://appetize.io/app/b_54wt3owegydw4jszwrdx5up22i",
      },
      {
        title: "GitHub",
        href: "https://github.com/theharisamjad/WeatherWorld",
      },
    ],
  },
];

export const defaultProductId = "samu";

// The "AI-built app to production" service, shown between Work and About.
export const rescue = {
  title: "I turn AI-built apps into apps that ship.",
  lead: "Built your app with Cursor, Lovable, Bolt, Replit or v0 and it won't hold up in production? I take vibe-coded React Native and React.js apps and make them stable, fast and ready for the App Store and Google Play.",
  before: {
    label: "Go from this",
    items: [
      "Crashes and red-screen TypeErrors",
      "8-second loads and janky screens",
      "// TODO: fix, scattered through the code",
      "Builds that fail store review",
    ],
  },
  after: {
    label: "To this",
    items: [
      "Crash reporting with Sentry and Crashlytics, and the crashes fixed",
      "Fast startup and smooth lists on iOS and Android",
      "Typed, tested code with a real backend and database",
      "Released and live on the App Store and Google Play",
    ],
  },
  tags: ["React Native", "React.js", "iOS & Android", "8+ years"],
  availability: "Open to remote and contract work",
};

export const appCheckMailto =
  "mailto:info@theharisamjad.com?subject=Free%20App%20Check&body=App%20Store%20or%20Google%20Play%20link%2C%20or%20website%3A%0A%0AWhat%27s%20bothering%20you%20most%20about%20it%3A%0A";

export const services = {
  title: "Ways to work with me",
  lead: "Starting prices, so you can tell quickly if we're a fit. Before any paid work I send a one-page scope with a fixed price, and nothing starts until you agree to it.",
  packages: [
    {
      id: "check",
      name: "Free App Check",
      summary: "Send me your app or website. I send back the 5 things I'd fix first.",
      includes: "Crashes, speed, store review risks, in priority order. No call needed.",
      price: "Free",
      time: "48 hours",
      cta: "Send your link",
    },
    {
      id: "ship",
      name: "Ship-It Sprint",
      summary: "For an AI-built or half-finished app that isn't ready for real users.",
      includes: "Crash reporting and fixes, faster startup, a proper backend where it needs one, and the release on both stores.",
      price: "From $2,500",
      time: "2 to 4 weeks",
      cta: "Ask about this",
    },
    {
      id: "launch",
      name: "App Launch",
      summary: "For an idea that needs to become an app people can download.",
      includes: "iOS and Android app in React Native, backend, database and admin, with sign-in, payments and notifications if you need them.",
      price: "From $8,000",
      time: "6 to 10 weeks",
      cta: "Ask about this",
    },
    {
      id: "website",
      name: "Business Website",
      summary: "For a business that needs a site customers can find and act on.",
      includes: "Fast on phones, written around what your customers search for, and set up for Google and AI assistants like ChatGPT.",
      price: "From $1,500",
      time: "2 to 3 weeks",
      cta: "Ask about this",
    },
    {
      id: "care",
      name: "Care Plan",
      summary: "For an app or site that's live and needs someone looking after it.",
      includes: "Upgrades, crash monitoring and fixes, store releases and small changes each month.",
      price: "From $600",
      time: "per month",
      cta: "Ask about this",
    },
  ],
  howItRuns:
    "How a project runs: we start with the free check or a short call, I send the scope and price, you get a build to try every week, and at the end the code and the accounts are in your name.",
};

export const faq = {
  title: "Questions",
  items: [
    {
      q: "Do you work with clients outside Pakistan?",
      a: "Yes. I've worked remotely with teams in the US, the UAE, Nigeria and Chile.",
    },
    {
      q: "Will I work with you directly?",
      a: "Yes. I do the work myself, so you talk to the person writing the code.",
    },
    {
      q: "My app was built with Lovable, Bolt, Cursor or v0. Can you work with it?",
      a: "Yes. I fix what you have rather than rewriting it. If something really needs rebuilding, I'll explain why first.",
    },
    {
      q: "Who owns the code?",
      a: "You do. The code, store accounts and hosting stay in your name.",
    },
    {
      q: "How do payments work?",
      a: "Projects are paid in milestones, starting with a deposit. Care Plans are paid monthly.",
    },
    {
      q: "Is the App Check really free?",
      a: "Yes. You get the list whether or not we work together, and you can hand it to any developer.",
    },
  ],
};

export const about = {
  paragraphs: [
    "I'm a full-stack engineer based in Islamabad. Most of my work is React Native, and I usually own the backend behind the app too: the API, the database and the release pipeline.",
    "Outpost POS is the clearest example. I built it alone, from the PostgreSQL schema to the thermal printer in the kitchen, and it now runs service at a restaurant in Islamabad.",
    "I studied at UET Taxila and NUST. Away from the keyboard I play football and video games.",
  ],
  skills: [
    {
      group: "Mobile",
      items: [
        "React Native",
        "Expo",
        "TypeScript",
        "Redux",
        "Zustand",
        "MMKV",
        "Xamarin and .NET MAUI",
      ],
    },
    { group: "Web", items: ["React", "Next.js", "Vite", "HTML", "CSS"] },
    {
      group: "Backend",
      items: ["Node.js", "NestJS", "Express", "REST APIs", "Drizzle ORM"],
    },
    {
      group: "Data and cloud",
      items: [
        "PostgreSQL",
        "MongoDB",
        "SQLite",
        "Supabase",
        "Firebase",
        "AWS S3 and CloudFront",
      ],
    },
    { group: "Quality", items: ["Jest", "Sentry", "Crashlytics", "EAS"] },
  ],
  education: [
    { school: "UET Taxila", degree: "Bachelor's in Computer Engineering" },
    { school: "NUST", degree: "Master's in Software Engineering" },
  ],
};

export const contact = {
  title: "Need an app built, fixed or found?",
  description:
    "Send me your app or website for a free check, or tell me about your idea. I'm also open to senior remote and contract roles. Email is the quickest way to reach me.",
};

// SEARCH ENGINE
export const SEO = {
  name: "Haris Amjad",
  title: "Haris Amjad | Senior Full-Stack Engineer, React Native",
  description:
    "Haris Amjad takes apps from idea or AI draft to the App Store and Google Play. Senior React Native engineer offering a free App Check, fixed-price app rescue, app builds, websites that get found on Google and ChatGPT, and monthly care plans.",
  keywords: [
    "React Native developer",
    "React.js developer",
    "iOS and Android app developer",
    "fix AI-built app",
    "vibe-coded app to production",
    "Cursor Lovable Bolt app fix",
    "mobile app rescue",
    "MVP app development",
    "website development",
    "AI search visibility",
    "full-stack engineer",
    "contract mobile developer",
    "remote React Native engineer",
  ],
  og_img: og_image.src,
  seo_img: google_seo_image.src,
  twitter_img: og_image.src,
  url: "https://www.theharisamjad.com",
};

export const links = {
  title: "Haris Amjad",
  description: "Senior full-stack engineer, React Native first.",
  cards: [
    { title: "Website", link: "/" },
    { title: "Résumé", link: person.resume },
    { title: "LinkedIn", link: person.linkedin },
    { title: "GitHub", link: person.github },
    { title: "Email", link: `mailto:${person.email}` },
  ],
};
