"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Volume2, 
  VolumeX, 
  ExternalLink,
  ChevronDown
} from "lucide-react";

import { StarField } from "./components/StarField";
import { ImageReveal } from "./components/ImageReveal";
import { TreasureMap } from "./components/TreasureMap";
import { Chatbot } from "./components/Chatbot";
import { ScrollReveal } from "./components/ui/ScrollReveal";
import { TiltCard } from "./components/ui/TiltCard";


// Social Icons as direct SVG components to avoid lucide-react export issues
const LinkedInIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const GithubIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const MailIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-9.458l4.623 3.746zm-4.141-5.929h19.036l-9.518 7.718-9.518-7.718zm14.895 5.929l4.623-3.746v9.458l-4.623-5.712zm-9.377 1.657l1.377 1.116 1.377-1.116 5.86 7.243h-14.474l5.86-7.243z"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

// Experience Quest Nodes Data
const experiences = [
  {
    id: "novi",
    level: 21,
    company: "Novi",
    role: "SDE I — Backend",
    period: "Jul 2025 - Present",
    initial: "N",
    skills: ["Java", "Kotlin", "AWS", "PostgreSQL"],
    details: "Building scalable backend systems in Java and Kotlin for credit underwriting strategies driving millions in revenue. Contributed to the re-architecture of a high-scale Customer Device Service (~100K RPM), reducing infrastructure costs by over 50%. Built an end-to-end QA testing suite to strengthen underwriting reliability. Supported migration of services from AWS to OCI while maintaining reliability, compliance, and custom alerting."
  },
  {
    id: "scapia-3",
    level: 20,
    company: "Scapia",
    role: "Data Science & Backend Intern",
    period: "May 2024 - Dec 2024",
    initial: "S",
    skills: ["Spring Boot", "Java", "Python", "PostgreSQL"],
    details: "Developed a Credit Fraud Risk Analysis API in Spring Boot for real-time fraud scoring during onboarding. Built a Merchant Mapping Automation Tool that grew unique mappings from 800 to 32,500 while reducing maintenance work by 90%. Designed the Smart Forex Experience with real-time currency limits, transaction analysis, and trip summaries."
  },
  {
    id: "scapia-2",
    level: 19,
    company: "Scapia",
    role: "Engineering Intern",
    period: "Jun 2023 - Jul 2023",
    initial: "S",
    skills: ["Flutter", "Dart", "Spring Boot"],
    details: "Optimized PDF generation using Dart and Spring Boot, cutting latency by 90% — the service is now used daily for booking and cancellation PDFs. Built and optimized transaction query endpoints, resolving high CPU usage bottlenecks during peak user traffic."
  },
  {
    id: "scapia-1",
    level: 18,
    company: "Scapia",
    role: "Engineering Intern",
    period: "Jul 2022 - Aug 2022",
    initial: "S",
    skills: ["Flutter", "Dart"],
    details: "Built the initial onboarding screens and KYC flow integration for the Scapia travel credit card application, supporting a successful launch. Collaborated on frontend components and state management."
  }
];

// Achievements Data
const achievements = [
  { id: 1, title: "Camp K12 Hackathon", level: "1st", color: "#f5b301" },
  { id: 2, title: "NASA Space Apps '19 (Global Nominee)", level: "Nominee", color: "#c37a3f" },
  { id: 3, title: "SEEP 2.0 Entrepreneurship", level: "2nd", color: "#8793a3" },
  { id: 4, title: "NASA Space Apps '18 (Bangalore)", level: "3rd", color: "#b87333" },
  { id: 5, title: "Google DSC BPHC Lead", level: "Lead", color: "#5f9b32" },
  { id: 6, title: "Teen Turks Competition", level: "Finalist", color: "#d28b4a" }
];

// Projects Data
const projects = [
  {
    title: "Guildly",
    tier: "I",
    image: "/projects/guildly.png",
    tech: ["Next.js", "TypeScript", "AI Agents", "Claude"],
    liveUrl: "https://www.tryguildly.com/",
    desc: "A collaborative hub for developers to form virtual guilds, embark on coding quests, and track communal progress with AI mentors."
  },
  {
    title: "Citrana AI",
    tier: "II",
    image: "/projects/citrana.png",
    tech: ["Python", "FastAPI", "React", "AI APIs", "PostgreSQL"],
    liveUrl: "https://citrana.in/",
    desc: "An intelligent security agent auditing smart contract vulnerabilities, generating remediations, and simulating code exploits dynamically."
  },
  {
    title: "Rideshare BPHC",
    tier: "III",
    image: "/projects/rideshare.png",
    tech: ["Flutter", "TypeScript", "GraphQL"],
    liveUrl: "https://play.google.com/store/apps/details?id=com.crux_bphc.rideshare&hl=en_ZA",
    desc: "Campus ridesharing mobile application connecting BITS Pilani students for secure, split-fare travel commutes."
  },
  {
    title: "Verana AI",
    tier: "IV",
    image: "/projects/verana.png",
    tech: ["Next.js", "Express", "TypeScript", "AI APIs"],
    desc: "Generative AI assistant helping developers outline codebase dependencies and construct visual workflow charts dynamically."
  }
];

// Side Quests Data
const sideQuests = [
  {
    title: "Mute on Ads Extension",
    desc: "A Chrome extension that automatically mutes your tab when ads play during live sports streams, and unmutes when the match resumes.",
    tech: "JavaScript Browser Extension"
  },
  {
    title: "Merchant Mapping API",
    desc: "A transaction merchant mapping API that maps thousands of transactions quickly and accurately to their respective merchants. Ran a pilot with a major Indian fintech company.",
    tech: "Spring Boot, PostgreSQL, AWS"
  },
  {
    title: "Celebrity Face GANs",
    desc: "Explored latent space arithmetic in GANs to manipulate facial attributes, like adding glasses to a face. Also used CycleGANs to transform faces between genders.",
    tech: "Python, PyTorch, TensorFlow"
  },
  {
    title: "AI Chess Bot",
    desc: "A chess engine using alpha-beta pruning and depth-first search to play competitive games against human players.",
    tech: "Python, Algorithms"
  }
];

const heroFireflies = [
  { left: "18%", bottom: "45%", size: "6px", opacity: 0.85 },
  { left: "35%", bottom: "55%", size: "4px", opacity: 0.65 },
  { left: "55%", bottom: "40%", size: "6px", opacity: 0.75 },
  { left: "72%", bottom: "50%", size: "4px", opacity: 0.55 },
  { left: "85%", bottom: "42%", size: "6px", opacity: 0.65 },
  { left: "8%", bottom: "38%", size: "4px", opacity: 0.75 },
  { left: "45%", bottom: "60%", size: "4px", opacity: 0.55 },
];

const forestEyes = [
  { left: "2%", bottom: "38%", color: "#FF4422", size: 5, gap: 5 },
  { left: "6%", bottom: "52%", color: "#FFB800", size: 7, gap: 8 },
  { left: "11%", bottom: "42%", color: "#FF6B18", size: 5, gap: 5 },
  { left: "16%", bottom: "55%", color: "#FF4422", size: 5, gap: 5 },
  { left: "21%", bottom: "40%", color: "#FFB800", size: 7, gap: 8 },
  { left: "26%", bottom: "50%", color: "#FF6B18", size: 5, gap: 5 },
  { left: "31%", bottom: "44%", color: "#FF4422", size: 7, gap: 8 },
  { left: "36%", bottom: "55%", color: "#FFB800", size: 5, gap: 5 },
  { left: "41%", bottom: "42%", color: "#FF6B18", size: 5, gap: 5 },
  { left: "55%", bottom: "48%", color: "#FF4422", size: 5, gap: 5 },
  { left: "60%", bottom: "40%", color: "#FFB800", size: 7, gap: 8 },
  { left: "65%", bottom: "54%", color: "#FF6B18", size: 5, gap: 5 },
  { left: "70%", bottom: "42%", color: "#FF4422", size: 5, gap: 5 },
  { left: "75%", bottom: "52%", color: "#FFB800", size: 7, gap: 8 },
  { left: "81%", bottom: "44%", color: "#FF6B18", size: 5, gap: 5 },
  { left: "87%", bottom: "54%", color: "#FF4422", size: 5, gap: 5 },
  { left: "93%", bottom: "40%", color: "#FFB800", size: 7, gap: 8 },
];

export default function Home() {
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Play audio click effect (simple synth beep)
  const playBeep = (freq = 400, type: OscillatorType = "sine", duration = 0.08) => {
    if (!soundEnabled) return;
    try {
      const AudioContextConstructor =
        window.AudioContext ||
        (window as Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;

      if (!AudioContextConstructor) return;

      const ctx = new AudioContextConstructor();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // AudioContext blocked
    }
  };


  return (
    <div className="relative min-h-screen selection:bg-orange-500 selection:text-white bg-[#16110d] text-white overflow-x-hidden antialiased">
      
      {/* Sound Overlay Control (Floating Top-Right) */}
      <div className="fixed top-6 right-6 z-50 flex items-center gap-4">
        <button 
          onClick={() => {
            setSoundEnabled(!soundEnabled);
            if (!soundEnabled) {
              setTimeout(() => playBeep(600, "sine", 0.1), 50);
            }
          }}
          className="bg-black/60 backdrop-blur-md border border-white/20 p-2.5 rounded-full hover:border-orange-500 transition-colors"
          title={soundEnabled ? "Mute audio cues" : "Unmute audio cues"}
        >
          {soundEnabled ? <Volume2 size={16} className="text-orange-500" /> : <VolumeX size={16} className="text-white/60" />}
        </button>
      </div>

      {/* Floating Header Navigation */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-40 bg-black/70 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/10 shadow-2xl">
        <nav className="flex gap-6 text-xs font-semibold uppercase tracking-widest text-white/70">
          <a href="#about" onClick={() => playBeep(400)} className="hover:text-orange-500 transition-colors">About</a>
          <a href="#experience" onClick={() => playBeep(400)} className="hover:text-orange-500 transition-colors">Experience</a>
          <a href="#projects" onClick={() => playBeep(400)} className="hover:text-orange-500 transition-colors">Projects</a>
          <a href="#connect" onClick={() => playBeep(400)} className="hover:text-orange-500 transition-colors">Connect</a>
        </nav>
      </header>

      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#080E1C] via-[#0B1420] to-[#0E1A16]">
        
        {/* WebGL Starfield */}
        <StarField />

        {/* Moon with layered glow */}
        <div
          className="absolute rounded-full pointer-events-none z-10"
          style={{
            top: "8%", right: "12%",
            width: 50, height: 50,
            background: "#FFF8E8",
            boxShadow: "0 0 40px 10px rgba(255,248,232,0.2), 0 0 80px 30px rgba(255,248,232,0.08)",
          }}
        />

        {/* Hero Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative z-30 -mt-[12vh] px-6 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="mb-6 text-[10px] md:text-sm uppercase tracking-[0.3em] text-[#ff8236] font-semibold drop-shadow-[0_0_12px_rgba(255,130,54,0.3)]"
          >
            a new quest begins
          </motion.p>
          <h1 className="hero-heading text-7xl sm:text-8xl md:text-9xl lg:text-[11rem] font-extrabold leading-[0.85] select-none">
            <span className="block text-[#ff6b00] drop-shadow-[0_0_44px_rgba(255,130,54,0.42)]">Arun</span>
            <span className="block text-[#fffdf8] drop-shadow-[0_0_28px_rgba(255,255,255,0.16)]">Mahajan</span>
          </h1>
          
          {/* Scroll prompt */}
          <div className="mt-9 md:mt-12 flex flex-col items-center gap-2">
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/35 font-bold">
              venture forth
            </span>
            <motion.button
              type="button"
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="text-[#ff8236] cursor-pointer"
              onClick={() => {
                playBeep(450, "sine", 0.08);
                document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
              }}
              aria-label="Scroll to about section"
            >
              <ChevronDown size={18} />
            </motion.button>
          </div>
        </motion.div>

        {/* Campfire warm glow */}
        <div
          className="absolute z-[6] pointer-events-none"
          style={{
            left: "50%",
            bottom: "-5%",
            transform: "translateX(-50%)",
            width: "600px",
            height: "450px",
            background:
              "radial-gradient(ellipse at 50% 70%, rgba(255,130,54,0.18) 0%, rgba(255,184,0,0.07) 38%, transparent 68%)",
          }}
        />

        <div className="jungle-landscape-container absolute bottom-0 left-0 w-full pointer-events-none select-none z-10">
          <div className="absolute bottom-0 left-0 w-full h-[18%] bg-[#1A1710]" />

          <div className="absolute inset-0 z-10">
            {heroFireflies.map((firefly, index) => (
              <div
                key={index}
                className={`hero-firefly firefly-d${index}`}
                style={{
                  left: firefly.left,
                  bottom: firefly.bottom,
                  width: firefly.size,
                  height: firefly.size,
                  opacity: firefly.opacity,
                }}
              />
            ))}
          </div>

          <svg viewBox="0 0 1440 500" className="absolute bottom-0 w-full h-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <path d="M0,320 C60,280 100,220 180,240 C260,260 300,180 400,200 C500,220 540,160 640,180 C740,200 780,140 880,170 C980,200 1020,150 1100,175 C1180,200 1220,160 1300,190 C1380,220 1420,180 1440,200 L1440,500 L0,500Z" fill="#15221A" />
            <path d="M0,360 C80,330 140,270 240,290 C340,310 380,240 500,260 C620,280 660,220 780,240 C900,260 940,210 1060,235 C1180,260 1220,210 1340,240 C1400,255 1440,230 1440,240 L1440,500 L0,500Z" fill="#112018" opacity="0.8" />
          </svg>

          <svg viewBox="0 0 1440 500" className="absolute bottom-0 w-full h-[90%]" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <path d="M0,400 L0,300 C50,280 100,250 160,265 C220,280 260,240 330,235 C400,230 440,260 510,248 C580,236 620,210 700,220 C780,230 820,200 900,195 C980,190 1020,220 1100,210 C1180,200 1220,180 1300,195 C1380,210 1420,195 1440,200 L1440,500 L0,500Z" fill="#0E1A0E" />
          </svg>

          <svg viewBox="0 0 1440 500" className="absolute bottom-0 w-full h-[72%]" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <ellipse cx="80" cy="365" rx="90" ry="55" fill="#051403" />
            <ellipse cx="200" cy="370" rx="80" ry="50" fill="#051403" />
            <ellipse cx="350" cy="362" rx="85" ry="52" fill="#051403" />
            <ellipse cx="500" cy="368" rx="78" ry="48" fill="#051403" />
            <ellipse cx="650" cy="365" rx="82" ry="50" fill="#051403" />
            <ellipse cx="800" cy="370" rx="88" ry="52" fill="#051403" />
            <ellipse cx="950" cy="363" rx="80" ry="48" fill="#051403" />
            <ellipse cx="1100" cy="368" rx="85" ry="50" fill="#051403" />
            <ellipse cx="1250" cy="365" rx="82" ry="52" fill="#051403" />
            <ellipse cx="1400" cy="370" rx="90" ry="55" fill="#051403" />
            <rect x="0" y="420" width="1440" height="80" fill="#051403" />
          </svg>

          <svg viewBox="0 0 1440 400" className="absolute bottom-0 w-full h-[78%]" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,400 L0,310 C30,295 70,270 120,280 C170,290 200,255 260,248 C320,241 350,265 410,253 C470,241 510,260 570,248 C630,236 670,215 740,225 C810,235 840,208 910,200 C980,192 1010,220 1080,210 C1150,200 1190,180 1260,192 C1330,204 1380,188 1440,198 L1440,400Z" fill="#051403" />
          </svg>

          <svg viewBox="0 0 1440 500" className="absolute bottom-0 w-full h-[65%]" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <rect x="0" y="440" width="1440" height="60" fill="#1A1710" />
            <ellipse cx="-20" cy="420" rx="65" ry="28" fill="#091408" />
            <ellipse cx="50" cy="418" rx="58" ry="26" fill="#091408" />
            <ellipse cx="110" cy="422" rx="62" ry="27" fill="#091408" />
            <ellipse cx="170" cy="416" rx="55" ry="25" fill="#091408" />
            <ellipse cx="225" cy="420" rx="60" ry="28" fill="#091408" />
            <ellipse cx="285" cy="418" rx="56" ry="26" fill="#091408" />
            <ellipse cx="340" cy="422" rx="62" ry="27" fill="#091408" />
            <ellipse cx="400" cy="417" rx="58" ry="25" fill="#091408" />
            <ellipse cx="455" cy="421" rx="55" ry="26" fill="#091408" />
            <ellipse cx="515" cy="419" rx="60" ry="28" fill="#091408" />
            <ellipse cx="575" cy="422" rx="56" ry="25" fill="#091408" />
            <ellipse cx="630" cy="417" rx="58" ry="27" fill="#091408" />
            <ellipse cx="810" cy="418" rx="60" ry="26" fill="#091408" />
            <ellipse cx="870" cy="421" rx="55" ry="28" fill="#091408" />
            <ellipse cx="930" cy="417" rx="62" ry="25" fill="#091408" />
            <ellipse cx="990" cy="420" rx="58" ry="27" fill="#091408" />
            <ellipse cx="1050" cy="418" rx="56" ry="26" fill="#091408" />
            <ellipse cx="1110" cy="422" rx="60" ry="28" fill="#091408" />
            <ellipse cx="1170" cy="416" rx="55" ry="25" fill="#091408" />
            <ellipse cx="1230" cy="420" rx="62" ry="27" fill="#091408" />
            <ellipse cx="1290" cy="418" rx="58" ry="26" fill="#091408" />
            <ellipse cx="1350" cy="421" rx="56" ry="28" fill="#091408" />
            <ellipse cx="1410" cy="417" rx="60" ry="25" fill="#091408" />
            <ellipse cx="1460" cy="420" rx="65" ry="27" fill="#091408" />
            <ellipse cx="720" cy="442" rx="120" ry="18" fill="#FF8236" opacity="0.08" />
            <ellipse cx="720" cy="442" rx="70" ry="10" fill="#FF8236" opacity="0.14" />
            <line x1="672" y1="440" x2="768" y2="432" stroke="#5C3D1E" strokeWidth="9" strokeLinecap="round" />
            <line x1="668" y1="431" x2="772" y2="440" stroke="#5C3D1E" strokeWidth="9" strokeLinecap="round" />
            <line x1="690" y1="444" x2="750" y2="444" stroke="#4A3018" strokeWidth="8" strokeLinecap="round" />
            <circle cx="672" cy="440" r="5" fill="#4A3018" />
            <circle cx="768" cy="432" r="5" fill="#4A3018" />
            <circle cx="668" cy="431" r="4.5" fill="#4A3018" />
            <circle cx="772" cy="440" r="4.5" fill="#4A3018" />
            <ellipse className="campfire-glow" cx="720" cy="420" rx="30" ry="8" fill="#FF8236" opacity="0.15" />
            <path className="campfire-flame-1" d="M720,394 C730,406 750,420 747,434 C744,440 734,444 720,444 C706,444 696,440 693,434 C690,420 710,406 720,394Z" fill="#FF8236" />
            <path className="campfire-flame-2" d="M720,402 C728,411 743,423 740,434 C738,439 730,442 720,442 C710,442 702,439 700,434 C697,423 712,411 720,402Z" fill="#FFB800" />
            <path className="campfire-flame-3" d="M720,410 C726,416 736,425 734,434 C733,438 727,440 720,440 C713,440 707,438 706,434 C704,425 714,416 720,410Z" fill="#FFD966" />
            <path className="campfire-flame-4" d="M720,418 C724,423 730,428 729,434 C728,437 725,439 720,439 C715,439 712,437 711,434 C710,428 716,423 720,418Z" fill="#FFF0D0" />
            <ellipse cx="685" cy="442" rx="6" ry="3.5" fill="#2D2D2D" opacity="0.4" />
            <ellipse cx="755" cy="441" rx="5" ry="3" fill="#2D2D2D" opacity="0.35" />
            <ellipse cx="695" cy="446" rx="4" ry="2.5" fill="#2D2D2D" opacity="0.3" />
            <ellipse cx="748" cy="445" rx="5" ry="2.5" fill="#2D2D2D" opacity="0.3" />
            <path d="M60,440 L55,425 L65,440" fill="#1A1710" opacity="0.6" />
            <path d="M300,438 L295,422 L305,438" fill="#1A1710" opacity="0.5" />
            <path d="M580,439 L575,426 L585,439" fill="#1A1710" opacity="0.5" />
            <path d="M900,437 L895,423 L905,437" fill="#1A1710" opacity="0.6" />
            <path d="M1150,438 L1145,424 L1155,438" fill="#1A1710" opacity="0.5" />
            <path d="M1350,439 L1345,425 L1355,439" fill="#1A1710" opacity="0.6" />
          </svg>

          <div className="forest-eye-zone absolute bottom-0 left-0 w-full z-[12] pointer-events-auto cursor-default" style={{ height: "32%" }}>
            {forestEyes.map((eye, index) => (
              <div
                key={index}
                className="forest-eye"
                style={{
                  left: eye.left,
                  bottom: eye.bottom,
                  gap: `${eye.gap}px`,
                  transitionDelay: `${index * 22}ms`,
                }}
              >
                <span
                  style={{
                    width: `${eye.size}px`,
                    height: `${Math.max(4, eye.size - 2)}px`,
                    backgroundColor: eye.color,
                    boxShadow: `0 0 ${eye.size + 1}px ${eye.color}`,
                  }}
                />
                <span
                  style={{
                    width: `${eye.size}px`,
                    height: `${Math.max(4, eye.size - 2)}px`,
                    backgroundColor: eye.color,
                    boxShadow: `0 0 ${eye.size + 1}px ${eye.color}`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* ================= CHARACTER SHEET SECTION (DARK CHARCOAL & WOOD CARDS) ================= */}
      <section id="about" className="relative bg-[#16110d] py-24 px-6 overflow-hidden">
        
        {/* Climbing leafy vine SVGs on sides */}
        <div className="absolute top-0 bottom-0 left-0 w-40 pointer-events-none opacity-35 z-10 hidden lg:block">
          <svg className="h-full w-full animate-vine-sway" viewBox="0 0 180 1000" fill="none" stroke="#2f7d24" strokeWidth="2">
            <path d="M96,-20 C72,120 134,190 90,328 C48,462 111,560 82,704 C61,812 84,900 54,1020" />
            <path d="M36,80 C82,154 97,236 71,326 C51,398 23,472 60,576 C87,651 75,760 35,890" />
            <path d="M62,202 C34,182 20,178 8,188 C22,204 42,211 62,202Z" fill="#275f1f" stroke="none" />
            <path d="M104,254 C132,235 151,236 164,250 C145,265 122,267 104,254Z" fill="#2c6f22" stroke="none" />
            <path d="M74,394 C43,382 25,388 14,405 C35,416 58,414 74,394Z" fill="#2d7a24" stroke="none" />
            <path d="M91,486 C119,469 140,472 154,488 C135,504 111,503 91,486Z" fill="#286820" stroke="none" />
            <path d="M56,646 C31,625 13,622 0,634 C16,653 37,661 56,646Z" fill="#2d7a24" stroke="none" />
            <path d="M86,742 C113,720 134,719 151,734 C134,753 108,759 86,742Z" fill="#286820" stroke="none" />
            <path d="M42,858 C21,837 4,831 -12,840 C0,860 20,872 42,858Z" fill="#2f7d24" stroke="none" />
          </svg>
        </div>

        <div className="absolute top-0 bottom-0 right-0 w-40 pointer-events-none opacity-35 z-10 hidden lg:block">
          <svg className="h-full w-full animate-vine-sway-reverse" viewBox="0 0 180 1000" fill="none" stroke="#2f7d24" strokeWidth="2">
            <path d="M84,-20 C108,120 46,190 90,328 C132,462 69,560 98,704 C119,812 96,900 126,1020" />
            <path d="M144,80 C98,154 83,236 109,326 C129,398 157,472 120,576 C93,651 105,760 145,890" />
            <path d="M118,202 C146,182 160,178 172,188 C158,204 138,211 118,202Z" fill="#275f1f" stroke="none" />
            <path d="M76,254 C48,235 29,236 16,250 C35,265 58,267 76,254Z" fill="#2c6f22" stroke="none" />
            <path d="M106,394 C137,382 155,388 166,405 C145,416 122,414 106,394Z" fill="#2d7a24" stroke="none" />
            <path d="M89,486 C61,469 40,472 26,488 C45,504 69,503 89,486Z" fill="#286820" stroke="none" />
            <path d="M124,646 C149,625 167,622 180,634 C164,653 143,661 124,646Z" fill="#2d7a24" stroke="none" />
            <path d="M94,742 C67,720 46,719 29,734 C46,753 72,759 94,742Z" fill="#286820" stroke="none" />
            <path d="M138,858 C159,837 176,831 192,840 C180,860 160,872 138,858Z" fill="#2f7d24" stroke="none" />
          </svg>
        </div>

        {/* Torch wall sconces */}
        <div className="absolute top-[34%] left-6 w-20 h-24 pointer-events-none hidden lg:block z-10 opacity-90">
          <div className="absolute inset-0 rounded-full bg-orange-500/10 blur-2xl" />
          <svg viewBox="0 0 100 120" className="relative h-full w-full" fill="none" aria-hidden="true">
            <path d="M34 92 L48 104 L62 92" stroke="#5c3a21" strokeWidth="8" strokeLinecap="round" />
            <path d="M50 56 L50 100" stroke="#4a2b19" strokeWidth="7" strokeLinecap="round" />
            <path className="side-flame-1" d="M50 8 C60 24 74 34 70 51 C67 64 58 70 50 70 C42 70 33 64 30 51 C26 35 42 24 50 8Z" fill="#ff6b18" />
            <path className="side-flame-2" d="M50 22 C58 34 64 40 62 52 C60 61 55 65 50 65 C45 65 40 61 38 52 C36 40 44 34 50 22Z" fill="#ffb800" />
            <path className="side-flame-3" d="M50 34 C54 42 57 46 56 53 C55 58 52 61 50 61 C48 61 45 58 44 53 C43 46 47 42 50 34Z" fill="#fff0d0" />
          </svg>
        </div>
        <div className="absolute top-[34%] right-6 w-20 h-24 pointer-events-none hidden lg:block z-10 opacity-90">
          <div className="absolute inset-0 rounded-full bg-orange-500/10 blur-2xl" />
          <svg viewBox="0 0 100 120" className="relative h-full w-full" fill="none" aria-hidden="true">
            <path d="M34 92 L48 104 L62 92" stroke="#5c3a21" strokeWidth="8" strokeLinecap="round" />
            <path d="M50 56 L50 100" stroke="#4a2b19" strokeWidth="7" strokeLinecap="round" />
            <path className="side-flame-1" d="M50 8 C60 24 74 34 70 51 C67 64 58 70 50 70 C42 70 33 64 30 51 C26 35 42 24 50 8Z" fill="#ff6b18" />
            <path className="side-flame-2" d="M50 22 C58 34 64 40 62 52 C60 61 55 65 50 65 C45 65 40 61 38 52 C36 40 44 34 50 22Z" fill="#ffb800" />
            <path className="side-flame-3" d="M50 34 C54 42 57 46 56 53 C55 58 52 61 50 61 C48 61 45 58 44 53 C43 46 47 42 50 34Z" fill="#fff0d0" />
          </svg>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          
          {/* Header */}
          <div className="flex flex-col gap-1">
            <span className="text-orange-500 text-xs font-bold uppercase tracking-[0.25em]">About</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight font-serif text-white">Character Sheet</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Profile Avatar Card */}
            <div className="lg:col-span-5 flex flex-col items-center gap-4">
              <TiltCard className="relative w-full max-w-[340px] aspect-[4/5] bg-[#1a110a] border border-orange-500/45 rounded-xl overflow-hidden shadow-[0_22px_70px_rgba(0,0,0,0.42)]">
                
                {/* Image & Canvas wrapper via WebGL ImageReveal */}
                <div className="absolute inset-0 bg-[#24170d]">
                  <ImageReveal 
                    baseSrc="/projects/me.jpg" 
                    revealSrc="/projects/me_warrier.png"
                    alt="Arun Mahajan"
                    brushSize={0.2}
                    fadeSpeed={0.018}
                  />
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-5 pb-5 pt-20">
                  <div>
                    <span className="block text-2xl font-black leading-none text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                      Arun Mahajan
                    </span>
                    <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.28em] text-white/70">
                      Explorer
                    </span>
                  </div>
                  <span className="shrink-0 text-sm font-black text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                    Lv. 22
                  </span>
                </div>

              </TiltCard>
            </div>

            {/* Character Info Panel */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              {/* Bio Details Box */}
              <TiltCard className="bg-[#1b1714] border border-white/10 rounded-xl p-5 md:p-6 flex flex-col gap-5 shadow-[0_18px_50px_rgba(0,0,0,0.25)] hover:border-orange-500/35">
                <p className="text-sm md:text-base leading-relaxed text-white/85">
                  Hi, I&apos;m <strong className="text-orange-500 font-bold">Arun Mahajan</strong>, a recent graduate from{" "}
                  <strong className="text-orange-500 font-bold font-serif">BITS Pilani, Hyderabad Campus</strong>, where I studied{" "}
                  <strong className="text-white font-bold">Computer Science</strong>. I love building things and exploring new ideas. I&apos;m a{" "}
                  <strong className="text-white font-bold">generalist</strong> who enjoys working on startup ideas, turning problems into products, and constantly experimenting with new technologies.
                </p>

                {/* Badge */}
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-[#2b2018] border border-[#3e2e22] text-orange-500">
                    🔑 BITS Pilani 2021-2025
                  </span>
                </div>

                {/* Skills Section */}
                <div className="flex flex-col gap-3 border-t border-white/5 pt-4">
                  <h3 className="text-xs uppercase font-extrabold tracking-wider text-white/50">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Java", "Spring Boot", "Python", "Flutter", "React", "Typescript", "Javascript", "REST APIs", "Kotlin", "PostgreSQL", "MongoDB", "Redis", "Data Science", "AI", "Docker", "AWS"].map((skill, idx) => (
                      <span 
                        key={idx}
                        onClick={() => playBeep(280 + idx * 10, "sine", 0.05)}
                        className="px-3 py-1 rounded-md text-xs font-semibold bg-[#2b2018] border border-[#3e2e22] text-white/80 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all cursor-pointer shadow-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Connect Section */}
                <div className="flex flex-col gap-3 border-t border-white/5 pt-4">
                  <h3 className="text-xs uppercase font-extrabold tracking-wider text-white/50">Connect</h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <a href="https://www.linkedin.com/in/shubham-goyal-633201211/" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-orange-500 transition-colors border border-white/10 fill-white hover:fill-orange-500" title="LinkedIn">
                      <LinkedInIcon />
                    </a>
                    <a href="mailto:shubhamgl2003@gmail.com" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-orange-500 transition-colors border border-white/10 fill-white hover:fill-orange-500" title="Email">
                      <MailIcon />
                    </a>
                    <a href="https://github.com/shubham-goyal1" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-orange-500 transition-colors border border-white/10 fill-white hover:fill-orange-500" title="GitHub">
                      <GithubIcon />
                    </a>
                    <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-orange-500 transition-colors border border-white/10 fill-white hover:fill-orange-500" title="YouTube">
                      <YoutubeIcon />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-orange-500 transition-colors border border-white/10 fill-white hover:fill-orange-500" title="X (Twitter)">
                      <TwitterIcon />
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-orange-500 transition-colors border border-white/10 fill-white hover:fill-orange-500" title="Instagram">
                      <InstagramIcon />
                    </a>
                    
                    <a 
                      href="#" 
                      onClick={(e) => { e.preventDefault(); playBeep(500); }} 
                      className="ml-auto flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-[#ea580c] hover:bg-orange-600 text-white transition-all shadow-md"
                    >
                      📥 Resume
                    </a>
                  </div>
                </div>

                <p className="border-t border-white/5 pt-4 text-center text-[11px] leading-relaxed text-white/45">
                  Loves doodling · Loves traveling · Loves playing sports
                </p>
              </TiltCard>

            </div>

          </div>
        </div>

      </section>

      {/* ================= ACHIEVEMENTS UNLOCKED SECTION (DASHED GOLD BADGES) ================= */}
      <section className="bg-[#110c08] border-t border-white/5 py-16 px-6">
        <div className="max-w-5xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-1">
            <span className="text-orange-500 text-xs font-bold uppercase tracking-[0.25em]">Achievements Unlocked</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 justify-center">
            {achievements.map((ach) => (
              <div 
                key={ach.id}
                onClick={() => playBeep(350, "triangle", 0.05)}
                className="flex flex-col items-center text-center gap-3 cursor-pointer group"
              >
                {/* Badge medallion style */}
                <div
                  className="relative h-16 w-16 rounded-full bg-[#151312] border flex items-center justify-center shadow-md transition-all duration-300 group-hover:-translate-y-1"
                  style={{
                    borderColor: `${ach.color}80`,
                    boxShadow: `0 0 22px ${ach.color}24`,
                  }}
                >
                  <div
                    className="absolute inset-1 rounded-full border border-dashed"
                    style={{ borderColor: `${ach.color}55` }}
                  />
                  <div
                    className="absolute bottom-[-7px] h-3 w-4 rounded-b-full opacity-60"
                    style={{ backgroundColor: ach.color }}
                  />
                  <span
                    className="text-[10px] font-black uppercase tracking-wider"
                    style={{ color: ach.color }}
                  >
                    {ach.level}
                  </span>
                </div>
                <span className="text-[10px] font-semibold text-white/60 group-hover:text-white transition-colors leading-tight max-w-[110px]">
                  {ach.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EXPERIENCE PATH TIMELINE (SAND MAP THEME) ================= */}
      <section id="experience" className="bg-[#ebdcb9] text-[#2c1d11] py-24 px-6 border-t border-[#3d271d]/10">
        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          
          {/* Header */}
          <div className="flex flex-col gap-1">
            <span className="text-orange-600 text-xs font-bold uppercase tracking-[0.25em]">Journey So Far</span>
            <h2 className="text-4xl md:text-5xl font-black font-serif text-[#2c1d11]">Experience</h2>
            <p className="text-sm text-[#523f2b]/80 italic">Every stop, a story. Every role, a relic.</p>
          </div>

          <ScrollReveal>
            <TreasureMap stops={experiences} />
          </ScrollReveal>
        </div>
      </section>

      {/* ================= PROJECTS LOG SECTION ================= */}
      <section id="projects" className="bg-[#120b06] py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          
          <div className="flex flex-col gap-1">
            <span className="text-orange-500 text-xs font-bold uppercase tracking-[0.25em]">Active Quest Log</span>
            <h2 className="text-4xl md:text-5xl font-black font-serif text-white">Primary Quests</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((proj, idx) => (
              <TiltCard 
                key={idx}
                className="bg-black/35 border border-[#3e2e22]/40 hover:border-white/20 rounded-2xl overflow-hidden flex flex-col shadow-xl"
              >
                <div className="relative h-48 bg-white/5 overflow-hidden">
                  <Image 
                    src={proj.image} 
                    alt={proj.title} 
                    fill 
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-black/80 text-orange-500 border border-orange-500/35 font-bold text-[9px] px-2 py-0.5 rounded uppercase tracking-wider">
                    Tier {proj.tier}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <h3 className="font-bold text-lg text-white font-serif">{proj.title}</h3>
                    <p className="text-xs text-white/70 leading-relaxed">{proj.desc}</p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap gap-1">
                      {proj.tech.map((t, idx) => (
                        <span key={idx} className="bg-white/5 border border-white/10 text-[9px] font-bold px-2 py-0.5 rounded text-white/60">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                      {proj.liveUrl && (
                        <a 
                          href={proj.liveUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          onClick={() => playBeep(500)}
                          className="text-xs font-bold text-orange-500 hover:text-orange-400 flex items-center gap-1 transition-colors"
                        >
                          Launch App <ExternalLink size={10} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>

          {/* Side Quests */}
          <div className="flex flex-col gap-4 mt-8">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/50 border-b border-white/5 pb-2">
              🛡️ Side Quests
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sideQuests.map((quest, idx) => (
                <TiltCard 
                  key={idx}
                  onClick={() => playBeep(320 + idx * 10, "sine", 0.04)}
                  className="bg-white/5 border border-[#3e2e22]/40 hover:bg-white/10 rounded-xl p-5 flex flex-col justify-between gap-4 cursor-pointer transition-all"
                >
                  <div className="flex flex-col gap-1">
                    <h4 className="font-bold text-sm text-white">{quest.title}</h4>
                    <p className="text-xs text-white/60 leading-relaxed">{quest.desc}</p>
                  </div>
                  <span className="text-[9px] uppercase font-bold text-orange-500 tracking-wide">
                    {quest.tech}
                  </span>
                </TiltCard>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ================= CONNECT SECTION (SAGE GREEN CARD GRID) ================= */}
      <section id="connect" className="bg-[#eef1ea] text-[#2c1d11] py-24 px-6 border-t border-[#2c1d11]/10">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-12">
          
          <div className="flex flex-col gap-1">
            <span className="text-[#2d6a4f] text-xs font-bold uppercase tracking-[0.25em]">Treasure Found</span>
            <h2 className="text-5xl font-black font-serif text-[#2d6a4f] mt-1">Let&apos;s Connect</h2>
            <p className="text-xs text-[#523f2b]/80 uppercase tracking-wider font-semibold">take what you need, adventurer.</p>
          </div>

          {/* 5 RPG Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 w-full">
            
            {/* Card 1: Resume */}
            <TiltCard className="bg-white border border-[#2d6a4f]/15 rounded-2xl p-5 flex flex-col items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-3xl select-none">📦</span>
              <div className="flex flex-col items-center gap-1">
                <span className="font-bold text-sm text-[#2c1d11]">Resume</span>
                <span className="text-[10px] text-[#523f2b]/65 leading-snug">Full adventure log.</span>
              </div>
              <a 
                href="#"
                onClick={(e) => { e.preventDefault(); playBeep(520); }}
                className="w-full text-center py-1.5 rounded-lg bg-[#ebdcb9] hover:bg-[#d8c3a5] text-xs font-bold text-[#2c1d11] transition-colors"
              >
                LOOT →
              </a>
            </TiltCard>

            {/* Card 2: LinkedIn */}
            <TiltCard className="bg-white border border-[#2d6a4f]/15 rounded-2xl p-5 flex flex-col items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow fill-[#0077b5]">
              <span className="text-3xl select-none">💼</span>
              <div className="flex flex-col items-center gap-1">
                <span className="font-bold text-sm text-[#2c1d11]">LinkedIn</span>
                <span className="text-[10px] text-[#523f2b]/65 leading-snug">Join the party.</span>
              </div>
              <a 
                href="https://www.linkedin.com/in/shubham-goyal-633201211/" 
                target="_blank" 
                rel="noreferrer"
                onClick={() => playBeep(520)}
                className="w-full flex items-center justify-center gap-1 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-[#0077b5] text-xs font-bold transition-colors"
              >
                <LinkedInIcon /> CONNECT
              </a>
            </TiltCard>

            {/* Card 3: Email */}
            <TiltCard className="bg-white border border-[#2d6a4f]/15 rounded-2xl p-5 flex flex-col items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow fill-orange-700">
              <span className="text-3xl select-none">✉️</span>
              <div className="flex flex-col items-center gap-1">
                <span className="font-bold text-sm text-[#2c1d11]">Email</span>
                <span className="text-[10px] text-[#523f2b]/65 leading-snug">Send a raven.</span>
              </div>
              <a 
                href="mailto:shubhamgl2003@gmail.com"
                onClick={() => playBeep(520)}
                className="w-full flex items-center justify-center gap-1 py-1.5 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-700 text-xs font-bold transition-colors"
              >
                <MailIcon /> MESSAGE
              </a>
            </TiltCard>

            {/* Card 4: YouTube */}
            <TiltCard className="bg-white border border-[#2d6a4f]/15 rounded-2xl p-5 flex flex-col items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow fill-red-700">
              <span className="text-3xl select-none">🎬</span>
              <div className="flex flex-col items-center gap-1">
                <span className="font-bold text-sm text-[#2c1d11]">YouTube</span>
                <span className="text-[10px] text-[#523f2b]/65 leading-snug">Watch the journey.</span>
              </div>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer"
                onClick={() => playBeep(520)}
                className="w-full flex items-center justify-center gap-1 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold transition-colors"
              >
                <YoutubeIcon /> WATCH
              </a>
            </TiltCard>

            {/* Card 5: Instagram */}
            <TiltCard className="bg-white border border-[#2d6a4f]/15 rounded-2xl p-5 flex flex-col items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow fill-pink-700">
              <span className="text-3xl select-none">📸</span>
              <div className="flex flex-col items-center gap-1">
                <span className="font-bold text-sm text-[#2c1d11]">Instagram</span>
                <span className="text-[10px] text-[#523f2b]/65 leading-snug">Building in public.</span>
              </div>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                onClick={() => playBeep(520)}
                className="w-full flex items-center justify-center gap-1 py-1.5 rounded-lg bg-pink-50 hover:bg-pink-100 text-pink-700 text-xs font-bold transition-colors"
              >
                <InstagramIcon /> FOLLOW
              </a>
            </TiltCard>

          </div>

        </div>
      </section>

      {/* ================= FOOTER SECTION ================= */}
      <footer className="bg-[#020617] py-16 px-6 text-center border-t border-white/5 flex flex-col items-center gap-6">
        
        {/* Small bonfire flame */}
        <div className="w-8 h-8 flex items-center justify-center pointer-events-none opacity-80 animate-pulse">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
            <path d="M50,20 C53,40 65,50 65,65 C65,75 50,82 50,82 C50,82 35,75 35,65 C35,50 47,40 50,20 Z" fill="#ea580c" />
            <path d="M50,40 C52,50 58,55 58,65 C58,70 50,75 50,75 C50,75 42,70 42,65 C42,50 48,50 50,40 Z" fill="#f59e0b" />
          </svg>
        </div>

        {/* Small circular social links */}
        <div className="flex gap-4 fill-white/40">
          <a href="https://www.linkedin.com/in/shubham-goyal-633201211/" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-white hover:border-white transition-all hover:fill-white" title="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href="mailto:shubhamgl2003@gmail.com" className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-white hover:border-white transition-all hover:fill-white" title="Email">
            <MailIcon />
          </a>
          <a href="https://github.com/shubham-goyal1" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-white hover:border-white transition-all hover:fill-white" title="GitHub">
            <GithubIcon />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-white hover:border-white transition-all hover:fill-white" title="YouTube">
            <YoutubeIcon />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-white hover:border-white transition-all hover:fill-white" title="X (Twitter)">
            <TwitterIcon />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-white hover:border-white transition-all hover:fill-white" title="Instagram">
            <InstagramIcon />
          </a>
        </div>

        <p className="text-xs text-white/30 italic">
          the adventure never ends.
        </p>

        <p className="text-[10px] text-white/20">
          © {new Date().getFullYear()} Arun Mahajan. All rights reserved.
        </p>

      </footer>

      {/* Floating Chatbot Assistant */}
      <Chatbot playBeep={playBeep} />

    </div>
  );
}
