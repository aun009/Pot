// ============================================================
//  PORTFOLIO DATA — Edit this file to update your portfolio
// ============================================================

// ----------------------------------------------------------
// PERSONAL INFO
// ----------------------------------------------------------
export const personalInfo = {
  name: "Arun Mahajan",
  title: "Explorer",          // shown on the avatar card
  level: "Lv. 22",           // shown on the avatar card
  tagline: "a new quest begins", // hero section subtitle
  scrollCta: "venture forth",    // hero section scroll text
  bio: `Hi, I'm <strong>Arun Mahajan</strong>, a recent graduate from <strong>PGMCOE, Pune Campus</strong>, where I studied <strong>Computer Science</strong>. I love building things and exploring new ideas. I'm a <strong>generalist</strong> who enjoys working on ideas, turning problems into products, and constantly experimenting with new technologies.`,
  collegeBadge: "🔑 PGMCOE 2022-2026",
  hobbies: "Loves life · Loves traveling · Loves playing sports",
  resumeUrl: "#",  // replace "#" with your actual resume link
  footerTagline: "the adventure never ends.",
  footerCopyright: "Arun Mahajan",

  // Avatar images
  avatarBase: "/projects/me.jpg",
  avatarReveal: "/projects/me_warrier.png",

  // Skills list
  skills: [
    "Java", "Spring Boot", "React", "Next.js", "C", "C++",
    "Typescript", "Javascript", "REST APIs", "Kotlin",
    "K8S", "Linux", "RabbitMQ",
    "MySQL", "MongoDB", "Redis",
    "AI", "Docker", "AWS",
  ],
};

// ----------------------------------------------------------
// SOCIAL LINKS
// ----------------------------------------------------------
export const socialLinks = {
  linkedin: "https://linkedin.com/in/arun-mahajan-37159b203/", // update to your LinkedIn
  github:   "https://github.com/aun009",           // update to your GitHub
  email:    "mailto:arunmahajan@gmail.com",               // update to your email
  youtube:  "https://youtube.com",
  twitter:  "https://x.com/MahajanArun_tw",
  instagram: "https://www.instagram.com/js_arun_007?igsh=dGdlZ215ZnFucGk5",
};

// ----------------------------------------------------------
// ACHIEVEMENTS
// ----------------------------------------------------------
export const achievements = [
  { id: 1, title: "Camp K12 Hackathon",              level: "1st",      color: "#f5b301" },
  { id: 2, title: "NASA Space Apps '19 (Global Nominee)", level: "Nominee", color: "#c37a3f" },
  { id: 3, title: "SEEP 2.0 Entrepreneurship",       level: "2nd",      color: "#8793a3" },
  { id: 4, title: "NASA Space Apps '18 (Bangalore)", level: "3rd",      color: "#b87333" },
  { id: 5, title: "Google DSC BPHC Lead",            level: "Lead",     color: "#5f9b32" },
  { id: 6, title: "Teen Turks Competition",           level: "Finalist", color: "#d28b4a" },
];

// ----------------------------------------------------------
// PROJECTS
// ----------------------------------------------------------
export const projects = [
  {
    title: "Guildly",
    tier: "I",
    image: "/projects/guildly.png",
    tech: ["Next.js", "TypeScript", "AI Agents", "Claude"],
    liveUrl: "https://www.tryguildly.com/",
    shortDesc:
      "Run a company of AI employees. A Slack-like platform where AI employees do the work and you make the calls — with full human-in-the-loop control and top-tier auditability. Currently building this. In beta with waitlist access.",
    fullDesc: `Guildly is a platform for running a company staffed by AI employees, with full human-in-the-loop control and top-tier auditability. It lets a solo operator run a real company — the team keeps shipping even when you're not around.

The system runs the agents, not the other way around: every task follows investigate → plan → ticket → branch → PR → review, with no improvisation or silent changes. Every change has a receipt — code traces back through tickets to PRDs to the initial conversation. Slack-style searchable memory indexes channels, threads, PRDs, and code reviews so decisions stay discoverable months later. And agent personalities and memories stay with the AI employees, so you can swap between Claude, Codex, or future models without losing institutional knowledge.

It works through Slack-like channels, threads, and @-mentions. ticket boards, PRDs requiring approval, git worktrees (one per ticket), and GitHub PRs, plus an autopilot mode with token usage tracking. Currently in beta with waitlist access.`,
  },
  {
    title: "Citrana AI",
    tier: "II",
    image: "/projects/citrana.png",
    tech: ["Python", "FastAPI", "React", "AI APIs", "PostgreSQL"],
    liveUrl: "https://citrana.in/",
    demoUrl: "https://citrana.in/demo",
    shortDesc:
      "An AI-powered market research platform that helps businesses understand their market potential through customer segmentation with AI personas, detailed competitor analysis, and social media insights.",
    fullDesc: `Citrana AI is an AI-powered market research platform built for modern businesses. It connects AI-driven insights with real business decisions, helping teams identify market opportunities faster.

Built with Python and FastAPI for the backend with React on the frontend, the platform features AI-driven market research, customer persona generation, competitor analysis, and social media monitoring. Citrana helps businesses make data-driven decisions faster with AI-powered insights.`,
  },
  {
    title: "Rideshare BPHC",
    tier: "III",
    image: "/projects/rideshare.png",
    tech: ["Flutter", "TypeScript", "GraphQL"],
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.crux_bphc.rideshare&hl=en_ZA",
    shortDesc:
      "A carpooling app for the BITS Pilani Hyderabad campus that connects students sharing rides to airports, railway stations, and the city. Used by almost every student on campus.",
    fullDesc: `Rideshare BPHC is a cross-platform carpooling application built for the BITS Pilani Hyderabad campus community. It connects students traveling to the same destinations, letting them share cab rides and split costs for trips to the airport, railway station, and the city.

Built with Flutter for the frontend to support both Android and iOS, and a GraphQL backend with TypeScript. The app features real-time ride posting, destination-based matching, and ride history tracking. Rideshare was built in collaboration with Crux, the coding club of BITS Pilani Hyderabad, and is used by almost every college student on campus.`,
  },
  {
    title: "Verana AI",
    tier: "IV",
    image: "/projects/verana.png",
    tech: ["Next.js", "Express", "TypeScript", "AI APIs"],
    // liveUrl: "",  // uncomment and fill when live
    shortDesc:
      "An AI-assisted candidate assessment platform that tests how well candidates can work with AI rather than relying on outdated evaluation methods.",
    fullDesc: `Verana AI is a next-generation candidate assessment platform that evaluates how effectively candidates leverage AI tools in their workflow. Rather than testing rote knowledge, it measures AI collaboration skills — the most valuable trait in modern software development.

The platform generates real-world coding challenges and evaluates how candidates use AI assistance to solve them, providing detailed breakdowns of their problem-solving approach, AI utilization patterns, and code quality. Built with Next.js, Express, TypeScript, and integrated AI APIs for dynamic challenge generation and evaluation.`,
  },
];

// ----------------------------------------------------------
// SIDE QUESTS
// ----------------------------------------------------------
export const sideQuests = [
  {
    title: "Mute on Ads Extension",
    desc: "A Chrome extension that automatically mutes your tab when ads play during live sports streams, and unmutes when the match resumes.",
    tech: "JavaScript, Browser Extension",
  },
  {
    title: "Merchant Mapping API",
    desc: "A transaction merchant mapping API that maps thousands of transactions quickly and accurately to their respective merchants. Ran a pilot with a major Indian fintech company.",
    tech: "Spring Boot, PostgreSQL, AWS",
  },
  {
    title: "Celebrity Face GANs",
    desc: "Explored latent space arithmetic in GANs to manipulate facial attributes, like adding glasses to a face. Also used CycleGANs to transform faces between genders.",
    tech: "Python, PyTorch, TensorFlow",
  },
  {
    title: "AI Chess Bot",
    desc: "A chess engine using alpha-beta pruning and depth-first search to play competitive games against human players.",
    tech: "Python, C",
  },
  {
    title: "E-Commerce Website",
    desc: "A full-stack e-commerce platform with product catalog, cart management, order tracking, and payment integration.",
    tech: "React, Spring Boot, PostgreSQL",
  },
];

// ----------------------------------------------------------
// CONTACT SECTION CARDS
// ----------------------------------------------------------
export const contactCards = [
  {
    title: "Resume",
    desc: "Full adventure log.",
    action: "LOOT →",
    href: "#",  // replace with your resume link
    borderClass: "hover:border-[#f5a400] focus-visible:border-[#f5a400]",
    actionClass: "bg-[#fff6df] text-[#f5a400]",
    iconClass: "text-[#a57938]",
    icon: "chest",
  },
  {
    title: "LinkedIn",
    desc: "Join the party.",
    action: "CONNECT →",
    href: "https://linkedin.com/in/arun-mahajan-37159b203/", // update to your LinkedIn
    borderClass: "hover:border-[#0a66c2] focus-visible:border-[#0a66c2]",
    actionClass: "bg-[#eaf3ff] text-[#0a66c2]",
    iconClass: "text-[#0a66c2]",
    icon: "linkedin",
  },
  {
    title: "Email",
    desc: "Send a raven.",
    action: "MESSAGE →",
    href: "mailto:arunmahajan@gmail.com", // update to your email
    borderClass: "hover:border-[#ff6b2c] focus-visible:border-[#ff6b2c]",
    actionClass: "bg-[#fff0e9] text-[#ff6b2c]",
    iconClass: "text-[#ff6b2c]",
    icon: "mail",
  },
  {
    title: "YouTube",
    desc: "Watch the journey.",
    action: "WATCH →",
    href: "https://youtube.com", // update to your YouTube
    borderClass: "hover:border-[#ff0000] focus-visible:border-[#ff0000]",
    actionClass: "bg-[#ffe9e9] text-[#ff0000]",
    iconClass: "text-[#ff0000]",
    icon: "youtube",
  },
  {
    title: "Instagram",
    desc: "Building in public.",
    action: "FOLLOW →",
    href: "https://www.instagram.com/js_arun_007?igsh=dGdlZ215ZnFucGk5", // update to your Instagram
    borderClass: "hover:border-[#e1306c] focus-visible:border-[#e1306c]",
    actionClass: "bg-[#ffeaf2] text-[#e1306c]",
    iconClass: "text-[#e1306c]",
    icon: "instagram",
  },
];
