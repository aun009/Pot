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
  { id: 1, title: "Chess Competation",              level: "1st",      color: "255, 184, 0" },
  { id: 2, title: "NASA Space Apps '19 [Global Nominee]", level: "Nominee", color: "255, 168, 102" },
  { id: 3, title: "SEEP 2.0 Entrepreneurship Competition", level: "2nd",      color: "148, 163, 184" },
  { id: 4, title: "NASA Space Apps '18 (Bangalore)", level: "3rd",      color: "205, 127, 50" },
  { id: 5, title: "Google Developer Student Club BPHC", level: "Lead",     color: "74, 122, 46" },
  { id: 6, title: "Teen Turks Entrepreneurship Competition", level: "Finalist", color: "255, 168, 102" },
];

// ----------------------------------------------------------
// PROJECTS
// ----------------------------------------------------------
export const projects = [
  {
    title: "Unifix",
    tier: "I",
    image: "/projects/unifix.png",
    tech: ["React.js", "Javascript", "Linux", "Bash"],
    liveUrl: "https://unifix-dusky.vercel.app/",
    shortDesc:
      "One-stop solution for Linux lab issues. A campus PaaS where students download a script and problems vanish — dependencies installed, databases configured, systems fixed in one shot.",
    fullDesc: `UniFix is a lightweight Platform-as-a-Service for campus labs — built so students, TAs, and lab admins never waste another hour fighting broken environments.

It runs the fix, not the other way around: every common lab problem — missing dependencies, broken package installs, database misconfigurations, NFS mounts, permission errors — is pre-solved with a curated, ready-to-run Bash script. Students visit the portal, grab the right script, execute it, and move on. No stack traces. No admin tickets. No waiting.

The system closes the loop for instructors too: a feedback pipeline captures issues in real time, persists them to a cloud database, and fires email notifications so admins know exactly what's breaking across the lab. Every script is versioned and searchable, so fixes stay discoverable across semesters.

It works through a clean React portal with category-based navigation, a curated script library covering Python, Java, Docker, compilers, databases, storage, networking, and environment config — plus a feedback board and admin notification system. Currently open-source and actively maintained.

`,
  },
  {
    title: "Engifix",
    tier: "II",
    image: "/projects/engifix.png",
    tech: ["Python", "FastAPI", "React", "AI APIs", "PostgreSQL"],
    // liveUrl: "https://citrana.in/",
    demoUrl: "https://x.com/MahajanArun_tw/status/2069718067689763151?s=20",
    shortDesc:
      "A competitive programming companion app that aggregates upcoming coding contests from Codeforces, CodeChef, AtCoder, and LeetCode — all in one place, organized by platform and filtered for today and tomorrow.",
    fullDesc: `EngiFix is an Android app built for competitive programmers who want to stay on top of upcoming contests without juggling multiple platforms. It pulls live contest data from the clist.by API and presents it in a clean, organized feed — grouped by platform and filtered to show what's happening today and tomorrow.

Built with Kotlin and Jetpack Compose, the app follows a clean MVVM architecture with Retrofit for networking, Dagger Hilt for dependency injection, and StateFlow for reactive UI updates. Contest cards display platform, name, start/end times, and a live countdown badge for ongoing contests.

EngiFix removes the friction of contest tracking so you can focus on what matters — solving problems.`,
  },
  {
    title: "Remote Code Execution Engine",
    tier: "III",
    image: "/projects/rce.png",
    tech: ["Java", "Linux", "Docker"],
    liveUrl: "https://github.com/aun009/Remote-Code-Execution",
    shortDesc:
      "A secure, sandboxed code execution engine that runs untrusted code in isolated Docker containers — built from scratch to power online judges and coding platforms.",
    fullDesc: `A production-grade Remote Code Execution (RCE) engine designed to safely run arbitrary user-submitted code at scale. Built to solve the hardest part of coding platforms: executing untrusted code without putting the host system at risk.

Each submission spins up an isolated Docker container with strict resource limits — CPU time, memory, and network access are all capped. The engine handles compilation, execution, stdout/stderr capture, and timeout enforcement, then tears down the container immediately after. Zero persistence, zero cross-contamination.

Built in Java with a clean REST API surface, the engine supports multiple languages out of the box and is architected to be horizontally scalable. The containerization layer uses the Docker SDK directly for fine-grained control over sandbox parameters.

Designed for real-world use cases: online judges, automated grading systems, and any platform that needs to run user code safely and reliably.`,
  },
  {
    title: "AI Interviewer",
    tier: "IV",
    image: "/projects/ai_interviewer.png",
    tech: ["React.js", "Express", "TypeScript", "WebRTC", "OpenAI", "Gemini"],
    liveUrl: "https://github.com/aun009/Ai-Interview",  // uncomment and fill when live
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
    // liveurl : ""
  },
  {
    title: "Merchant Mapping API",
    desc: "A transaction merchant mapping API that maps thousands of transactions quickly and accurately to their respective merchants. Ran a pilot with a major Indian fintech company.",
    tech: "Spring Boot, PostgreSQL, AWS",
    liveurl : ""
  },
  // {
  //   title: "Celebrity Face GANs",
  //   desc: "Explored latent space arithmetic in GANs to manipulate facial attributes, like adding glasses to a face. Also used CycleGANs to transform faces between genders.",
  //   tech: "Python, PyTorch, TensorFlow",
  //   liveurl : ""
  // },
  {
    title: "Open Source Contribution",
    desc: "I contributed to the cal.com, fixed the issue, but cant clear the explaination to the maintainers well",
    tech: "Next.js, Swagger, Typescript",
    liveurl : "https://github.com/calcom/cal.diy/issues/29564"
  },
  {
    title: "E-Commerce Website",
    desc: "A full-stack e-commerce platform with product catalog, cart management, order tracking, and payment integration.",
    tech: "React, Spring Boot, PostgreSQL",
    liveurl : ""
  },
];

// ----------------------------------------------------------
// EXPERIENCE  (shown on the treasure-map timeline)
// Each entry = one stop on the map. Add / remove freely.
// Order: most-recent first (index 0 = current job)
// ----------------------------------------------------------
export const experiences = [
{
  company: "Freelancing",
  role: "Independent Software Consultant",
  period: "Jul 2025 — Present",
  url: "https://github.com/aun009",
  description:
    "Partnering with startups, students, and businesses to build high-quality software products, from concept to deployment, across web, mobile, backend, and cloud platforms.",
  highlights: [
    "Delivered full-stack applications with modern technologies and scalable architectures",
    "Built secure backend systems, REST APIs, and database-driven solutions",
    "Developed Android applications with Kotlin, Jetpack Compose, and Firebase",
    "Automated deployments and infrastructure using Docker, Kubernetes, AWS, and CI/CD"
  ],
  tech: ["Full-Stack", "Backend", "Android", "Cloud", "DevOps"],
},
 {
  company: "Full-Stack Development",
  role: "Learner",
  period: "May 2024 — Present",
  url: "https://github.com/aun009",
  description:
    "Learning and building full-stack applications with modern frontend, backend, and cloud technologies.",
  highlights: [
    "Built end-to-end web applications",
    "Developed REST APIs and database-driven systems",
    "Worked with frontend, backend, and deployment workflows"
  ],
  tech: ["React.js", "Next.js", "PostgreSQL", "Node.js", "Spring Boot", "DevOps"],
},
  {
company: "DevOps",
role: "Learner",
period: "Jun 2023 — Present",
url: "https://aws.amazon.com",
description:
"Learning modern DevOps practices by building and deploying cloud-native applications using Docker, Kubernetes, AWS, Linux, and CI/CD pipelines. Focused on automation, container orchestration, infrastructure management, and scalable deployments.",
highlights: [
"Containerized applications using Docker and managed multi-service deployments",
"Deployed and managed Kubernetes workloads with Helm, Ingress, and service networking",
"Built CI/CD pipelines using GitHub Actions for automated build, test, and deployment workflows",
"Gained hands-on experience with AWS services, Linux administration, and Infrastructure as Code"
],
tech: ["Docker", "Kubernetes", "AWS", "Linux", "CI/CD", "GitHub Actions"],
},
{
  company: "Backend Development",
  role: "Learner",
  period: "Jul 2023 — Present",
  url: "https://spring.io/projects/spring-boot",
  description:
    "Focused on backend development using Java, Spring Boot, and SQL. Built RESTful APIs, implemented database-driven applications, and learned core software engineering concepts including authentication, data persistence, and application architecture.",
  highlights: [
    "Developed REST APIs using Spring Boot and Spring Data JPA",
    "Designed and optimized relational databases using MySQL and SQL",
    "Implemented authentication, CRUD operations, and layered application architecture",
    "Built backend projects following industry-standard development practices"
  ],
  tech: ["Java", "Spring Boot", "MySQL", "REST API"],
},
  {
    company: "Data Structures & Algorithms",
    role: "Learner",
    period: "Jul 2023 — Present",
    url: "https://codolio.com/profile/arun009",
    description:
      "Actively solving algorithmic and data structure problems across multiple competitive programming platforms. Focused on strengthening problem-solving, optimization techniques, and coding interview preparation.",
    highlights: [
      "Solved 700+ DSA and competitive programming problems across LeetCode, Codeforces, CodeChef, and other platforms",
      "Strengthened expertise in arrays, trees, graphs, dynamic programming, greedy algorithms, and advanced data structures",
      "Participated in competitive programming contests and improved analytical problem-solving skills"
    ],
    tech: ["C++", "DSA","Competitive Programming"],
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
    href: "mailto:arunmahajan9240@gmail.com", // update to your email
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
