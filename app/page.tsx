"use client";

import { useEffect, useState } from "react";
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
import { TiltCard } from "./components/ui/TiltCard";
import {
  personalInfo,
  socialLinks,
  achievements,
  projects,
  sideQuests,
  contactCards,
} from "./data";


// Social Icons as direct SVG components to avoid lucide-react export issues
const LinkedInIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const GithubIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const MailIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-9.458l4.623 3.746zm-4.141-5.929h19.036l-9.518 7.718-9.518-7.718zm14.895 5.929l4.623-3.746v9.458l-4.623-5.712zm-9.377 1.657l1.377 1.116 1.377-1.116 5.86 7.243h-14.474l5.86-7.243z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);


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



const footerFireflies = [
  { left: "5%", top: "16%", size: 2, delay: "0s" },
  { left: "12%", top: "32%", size: 1, delay: "1.7s" },
  { left: "26%", top: "22%", size: 1, delay: "0.8s" },
  { left: "45%", top: "28%", size: 1, delay: "2.2s" },
  { left: "64%", top: "16%", size: 3, delay: "0.4s" },
  { left: "78%", top: "18%", size: 1, delay: "1.2s" },
  { left: "93%", top: "30%", size: 2, delay: "2.8s" },
  { left: "28%", top: "64%", size: 2, delay: "1.5s" },
  { left: "44%", top: "73%", size: 3, delay: "0.2s" },
  { left: "80%", top: "50%", size: 2, delay: "2.1s" },
];

function hexToRgba(hex: string, alpha: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function renderContactIcon(icon: string) {
  if (icon === "linkedin") return <LinkedInIcon />;
  if (icon === "mail") return <MailIcon />;
  if (icon === "youtube") return <YoutubeIcon />;
  if (icon === "instagram") return <InstagramIcon />;

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 8h16v11H4V8Zm2 2v7h12v-7H6Zm3-5h6l2 3H7l2-3Zm1 1.5L9.2 8h5.6L14 6.5h-4Z" fill="currentColor" />
      <path d="M11 10h2v2h2v2h-2v2h-2v-2H9v-2h2v-2Z" fill="currentColor" opacity="0.45" />
    </svg>
  );
}

export default function Home() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [selectedSideQuest, setSelectedSideQuest] = useState<typeof sideQuests[0] | null>(null);

  const selectedQuestDetail = selectedProject
    ? {
      label: "Featured Quest",
      title: selectedProject.title,
      paragraphs: selectedProject.fullDesc.split("\n\n"),
      tech: selectedProject.tech,
      liveUrl: selectedProject.liveUrl,
      demoUrl: "demoUrl" in selectedProject ? selectedProject.demoUrl : undefined,
    }
    : selectedSideQuest
      ? {
        label: "Side Quest",
        title: selectedSideQuest.title,
        paragraphs: [selectedSideQuest.desc],
        tech: selectedSideQuest.tech.split(",").map((item) => item.trim()),
        liveUrl: "liveurl" in selectedSideQuest && selectedSideQuest.liveurl ? selectedSideQuest.liveurl : undefined,
        demoUrl: undefined,
      }
      : null;

  const closeQuestModal = () => {
    setSelectedProject(null);
    setSelectedSideQuest(null);
  };

  useEffect(() => {
    const updateNavbarVisibility = () => {
      setHasScrolled(window.scrollY > 32);
    };

    updateNavbarVisibility();
    window.addEventListener("scroll", updateNavbarVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateNavbarVisibility);
    };
  }, []);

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
      <header
        className={`fixed top-6 left-1/2 z-40 -translate-x-1/2 rounded-full border border-black/10 bg-white/90 px-8 py-3.5 shadow-2xl backdrop-blur-md transition-all duration-300 md:px-10 ${
          hasScrolled
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <nav className="flex gap-7 text-sm font-semibold tracking-wide text-stone-800 md:gap-8">
          <a href="#about" onClick={() => playBeep(400)} className="hover:text-[#c9a0a0] transition-colors">About</a>
          <a href="#experience" onClick={() => playBeep(400)} className="hover:text-[#c9a0a0] transition-colors">Experience</a>
          <a href="#projects" onClick={() => playBeep(400)} className="hover:text-[#c9a0a0] transition-colors">Projects</a>
          <a href="#connect" onClick={() => playBeep(400)} className="hover:text-[#c9a0a0] transition-colors">Connect</a>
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
            {personalInfo.tagline}
          </motion.p>
          <h1 className="hero-heading text-7xl sm:text-8xl md:text-9xl lg:text-[11rem] font-extrabold leading-[0.85] select-none">
            <span className="block text-[#ff6b00] drop-shadow-[0_0_44px_rgba(255,130,54,0.42)]">{personalInfo.name.split(" ")[0]}</span>
            <span className="block text-[#fffdf8] drop-shadow-[0_0_28px_rgba(255,255,255,0.16)]">{personalInfo.name.split(" ")[1]}</span>
          </h1>

          {/* Scroll prompt */}
          <div className="mt-9 md:mt-12 flex flex-col items-center gap-2">
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/35 font-bold">
              {personalInfo.scrollCta}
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
              "radial-gradient(ellipse at 50% 70%, rgba(255,130,54,0.3) 0%, rgba(255,184,0,0.12) 36%, transparent 70%)",
          }}
        />

        <div className="jungle-landscape-container absolute bottom-0 left-0 w-full pointer-events-none select-none z-10">
          <div className="absolute bottom-0 left-0 w-full h-[18%] bg-[#211a11]" />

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
            <path d="M0,320 C60,280 100,220 180,240 C260,260 300,180 400,200 C500,220 540,160 640,180 C740,200 780,140 880,170 C980,200 1020,150 1100,175 C1180,200 1220,160 1300,190 C1380,220 1420,180 1440,200 L1440,500 L0,500Z" fill="#102314" />
            <path d="M0,360 C80,330 140,270 240,290 C340,310 380,240 500,260 C620,280 660,220 780,240 C900,260 940,210 1060,235 C1180,260 1220,210 1340,240 C1400,255 1440,230 1440,240 L1440,500 L0,500Z" fill="#0d2011" opacity="0.9" />
          </svg>

          <svg viewBox="0 0 1440 500" className="absolute bottom-0 w-full h-[90%]" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <path d="M0,400 L0,300 C50,280 100,250 160,265 C220,280 260,240 330,235 C400,230 440,260 510,248 C580,236 620,210 700,220 C780,230 820,200 900,195 C980,190 1020,220 1100,210 C1180,200 1220,180 1300,195 C1380,210 1420,195 1440,200 L1440,500 L0,500Z" fill="#0b1e0d" />
          </svg>

          <svg viewBox="0 0 1440 500" className="absolute bottom-0 w-full h-[72%]" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <ellipse cx="80" cy="365" rx="90" ry="55" fill="#061a08" />
            <ellipse cx="200" cy="370" rx="80" ry="50" fill="#061a08" />
            <ellipse cx="350" cy="362" rx="85" ry="52" fill="#061a08" />
            <ellipse cx="500" cy="368" rx="78" ry="48" fill="#061a08" />
            <ellipse cx="650" cy="365" rx="82" ry="50" fill="#061a08" />
            <ellipse cx="800" cy="370" rx="88" ry="52" fill="#061a08" />
            <ellipse cx="950" cy="363" rx="80" ry="48" fill="#061a08" />
            <ellipse cx="1100" cy="368" rx="85" ry="50" fill="#061a08" />
            <ellipse cx="1250" cy="365" rx="82" ry="52" fill="#061a08" />
            <ellipse cx="1400" cy="370" rx="90" ry="55" fill="#061a08" />
            <rect x="0" y="420" width="1440" height="80" fill="#061a08" />
          </svg>

          <svg viewBox="0 0 1440 400" className="absolute bottom-0 w-full h-[78%]" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,400 L0,310 C30,295 70,270 120,280 C170,290 200,255 260,248 C320,241 350,265 410,253 C470,241 510,260 570,248 C630,236 670,215 740,225 C810,235 840,208 910,200 C980,192 1010,220 1080,210 C1150,200 1190,180 1260,192 C1330,204 1380,188 1440,198 L1440,400Z" fill="#071907" />
          </svg>

          <svg viewBox="0 0 1440 500" className="absolute bottom-0 w-full h-[65%]" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <rect x="0" y="440" width="1440" height="60" fill="#211a11" />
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

      {/* ================= CHARACTER SHEET SECTION (WARM FOREST CAMP) ================= */}
      <section id="about" className="about-forest-section relative py-24 px-6 overflow-hidden">

        {/* Climbing leafy vine SVGs on sides */}
        <div className="absolute top-0 bottom-0 left-[7%] w-56 pointer-events-none opacity-75 z-10 hidden lg:block">
          <svg className="h-full w-full animate-vine-sway" viewBox="0 0 180 1000" fill="none" stroke="#2D5016" strokeWidth="2.5">
            <path d="M96,-20 C72,120 134,190 90,328 C48,462 111,560 82,704 C61,812 84,900 54,1020" />
            <path d="M36,80 C82,154 97,236 71,326 C51,398 23,472 60,576 C87,651 75,760 35,890" />
            
            {/* Left Vine 1 Leaves */}
            <ellipse cx="85" cy="50" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(-20 85 50)" />
            <ellipse cx="105" cy="150" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(25 105 150)" />
            <ellipse cx="100" cy="260" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(-15 100 260)" />
            <ellipse cx="80" cy="380" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(30 80 380)" />
            <ellipse cx="80" cy="500" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(-20 80 500)" />
            <ellipse cx="95" cy="620" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(25 95 620)" />
            <ellipse cx="75" cy="740" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(-15 75 740)" />
            <ellipse cx="70" cy="860" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(30 70 860)" />
            <ellipse cx="60" cy="960" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(-25 60 960)" />

            {/* Left Vine 2 Leaves */}
            <ellipse cx="55" cy="110" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(20 55 110)" />
            <ellipse cx="90" cy="200" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(-30 90 200)" />
            <ellipse cx="80" cy="280" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(15 80 280)" />
            <ellipse cx="60" cy="360" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(-25 60 360)" />
            <ellipse cx="40" cy="440" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(20 40 440)" />
            <ellipse cx="45" cy="520" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(-15 45 520)" />
            <ellipse cx="75" cy="610" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(30 75 610)" />
            <ellipse cx="80" cy="700" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(-20 80 700)" />
            <ellipse cx="60" cy="800" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(15 60 800)" />
            <ellipse cx="40" cy="880" rx="6" ry="3.5" fill="#2D5016" opacity="0.75" transform="rotate(-30 40 880)" />
          </svg>
        </div>

        <div className="absolute top-0 bottom-0 right-[7%] w-56 pointer-events-none opacity-75 z-10 hidden lg:block">
          <svg className="h-full w-full animate-vine-sway-reverse" viewBox="0 0 180 1000" fill="none" stroke="#1A3A0A" strokeWidth="2.5">
            <path d="M84,-20 C108,120 46,190 90,328 C132,462 69,560 98,704 C119,812 96,900 126,1020" />
            <path d="M144,80 C98,154 83,236 109,326 C129,398 157,472 120,576 C93,651 105,760 145,890" />
            
            {/* Right Vine 1 Leaves */}
            <ellipse cx="95" cy="50" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(20 95 50)" />
            <ellipse cx="75" cy="150" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(-25 75 150)" />
            <ellipse cx="80" cy="260" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(15 80 260)" />
            <ellipse cx="100" cy="380" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(-30 100 380)" />
            <ellipse cx="100" cy="500" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(20 100 500)" />
            <ellipse cx="85" cy="620" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(-25 85 620)" />
            <ellipse cx="105" cy="740" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(15 105 740)" />
            <ellipse cx="110" cy="860" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(-30 110 860)" />
            <ellipse cx="120" cy="960" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(25 120 960)" />

            {/* Right Vine 2 Leaves */}
            <ellipse cx="125" cy="110" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(-20 125 110)" />
            <ellipse cx="90" cy="200" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(30 90 200)" />
            <ellipse cx="100" cy="280" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(-15 100 280)" />
            <ellipse cx="120" cy="360" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(25 120 360)" />
            <ellipse cx="140" cy="440" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(-20 140 440)" />
            <ellipse cx="135" cy="520" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(15 135 520)" />
            <ellipse cx="105" cy="610" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(-30 105 610)" />
            <ellipse cx="100" cy="700" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(20 100 700)" />
            <ellipse cx="120" cy="800" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(-15 120 800)" />
            <ellipse cx="140" cy="880" rx="6" ry="3.5" fill="#1A3A0A" opacity="0.75" transform="rotate(30 140 880)" />
          </svg>
        </div>

        {/* Torch wall sconces */}
        <div className="absolute top-[37%] left-8 w-24 h-28 pointer-events-none hidden lg:block z-10 opacity-95">
          <div className="absolute inset-0 rounded-full bg-orange-500/20 blur-2xl" />
          <svg viewBox="0 0 100 120" className="relative h-full w-full" fill="none" aria-hidden="true">
            <path d="M34 92 L48 104 L62 92" stroke="#5c3a21" strokeWidth="8" strokeLinecap="round" />
            <path d="M50 56 L50 100" stroke="#4a2b19" strokeWidth="7" strokeLinecap="round" />
            <path className="side-flame-1" d="M50 8 C60 24 74 34 70 51 C67 64 58 70 50 70 C42 70 33 64 30 51 C26 35 42 24 50 8Z" fill="#ff6b18" />
            <path className="side-flame-2" d="M50 22 C58 34 64 40 62 52 C60 61 55 65 50 65 C45 65 40 61 38 52 C36 40 44 34 50 22Z" fill="#ffb800" />
            <path className="side-flame-3" d="M50 34 C54 42 57 46 56 53 C55 58 52 61 50 61 C48 61 45 58 44 53 C43 46 47 42 50 34Z" fill="#fff0d0" />
          </svg>
        </div>
        <div className="absolute top-[37%] right-8 w-24 h-28 pointer-events-none hidden lg:block z-10 opacity-95">
          <div className="absolute inset-0 rounded-full bg-orange-500/20 blur-2xl" />
          <svg viewBox="0 0 100 120" className="relative h-full w-full" fill="none" aria-hidden="true">
            <path d="M34 92 L48 104 L62 92" stroke="#5c3a21" strokeWidth="8" strokeLinecap="round" />
            <path d="M50 56 L50 100" stroke="#4a2b19" strokeWidth="7" strokeLinecap="round" />
            <path className="side-flame-1" d="M50 8 C60 24 74 34 70 51 C67 64 58 70 50 70 C42 70 33 64 30 51 C26 35 42 24 50 8Z" fill="#ff6b18" />
            <path className="side-flame-2" d="M50 22 C58 34 64 40 62 52 C60 61 55 65 50 65 C45 65 40 61 38 52 C36 40 44 34 50 22Z" fill="#ffb800" />
            <path className="side-flame-3" d="M50 34 C54 42 57 46 56 53 C55 58 52 61 50 61 C48 61 45 58 44 53 C43 46 47 42 50 34Z" fill="#fff0d0" />
          </svg>
        </div>

        <div className="relative z-20 max-w-5xl mx-auto flex flex-col gap-12">

          {/* Header */}
          <div className="flex flex-col gap-1">
            <span className="text-orange-500 text-xs font-bold uppercase tracking-[0.25em]">About</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight font-serif text-white">Character Sheet</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Profile Avatar Card */}
            <div className="lg:col-span-6 flex flex-col items-center gap-4">
              <div className="relative w-full max-w-[430px] aspect-[4/5] bg-[#1f1914] border border-orange-500/55 rounded-xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.42)]">

                {/* Image & Canvas wrapper via WebGL ImageReveal */}
                <div className="absolute inset-0 bg-[#241c14]">
                  <ImageReveal
                    baseSrc={personalInfo.avatarBase}
                    revealSrc={personalInfo.avatarReveal}
                    alt={personalInfo.name}
                    brushSize={0.16}
                    fadeSpeed={0.006}
                    className="rounded-xl"
                  />
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-5 pb-5 pt-20">
                  <div>
                    <span className="block text-2xl font-black leading-none text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                      {personalInfo.name}
                    </span>
                    <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.28em] text-white/70">
                      {personalInfo.title}
                    </span>
                  </div>
                  <span className="shrink-0 text-sm font-black text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                    {personalInfo.level}
                  </span>
                </div>

              </div>
            </div>

            {/* Character Info Panel */}
            <div className="lg:col-span-6 flex flex-col gap-6">

              {/* Bio Details Box */}
              <TiltCard className="bg-[#1f1c18]/95 border border-white/14 rounded-xl p-5 md:p-6 flex flex-col gap-5 shadow-[0_18px_50px_rgba(0,0,0,0.24)] hover:border-orange-500/45">
                <p className="text-sm md:text-base leading-relaxed text-white/85" dangerouslySetInnerHTML={{ __html: personalInfo.bio }} />

                {/* Badge */}
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-[#34251a] border border-orange-500/35 text-orange-400">
                    {personalInfo.collegeBadge}
                  </span>
                </div>

                {/* Skills Section */}
                <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
                  <h3 className="text-xs uppercase font-extrabold tracking-[0.35em] text-orange-500">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        onClick={() => playBeep(280 + idx * 10, "sine", 0.05)}
                        className="px-3 py-1 rounded-md text-xs font-semibold bg-white/10 border border-white/18 text-white/85 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all cursor-pointer shadow-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Connect Section */}
                <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
                  <h3 className="text-xs uppercase font-extrabold tracking-[0.35em] text-orange-500">Connect</h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-white/15 hover:text-orange-500 transition-colors border border-white/18 fill-white hover:fill-orange-500" title="LinkedIn">
                      <LinkedInIcon />
                    </a>
                    <a href={socialLinks.email} className="p-2 rounded-lg bg-white/10 hover:bg-white/15 hover:text-orange-500 transition-colors border border-white/18 fill-white hover:fill-orange-500" title="Email">
                      <MailIcon />
                    </a>
                    <a href={socialLinks.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-white/15 hover:text-orange-500 transition-colors border border-white/18 fill-white hover:fill-orange-500" title="GitHub">
                      <GithubIcon />
                    </a>
                    <a href={socialLinks.youtube} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-white/15 hover:text-orange-500 transition-colors border border-white/18 fill-white hover:fill-orange-500" title="YouTube">
                      <YoutubeIcon />
                    </a>
                    <a href={socialLinks.twitter} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-white/15 hover:text-orange-500 transition-colors border border-white/18 fill-white hover:fill-orange-500" title="X (Twitter)">
                      <TwitterIcon />
                    </a>
                    <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-white/15 hover:text-orange-500 transition-colors border border-white/18 fill-white hover:fill-orange-500" title="Instagram">
                      <InstagramIcon />
                    </a>

                    <a
                      href={personalInfo.resumeUrl}
                      onClick={(e) => { if (personalInfo.resumeUrl === "#") e.preventDefault(); playBeep(500); }}
                      className="ml-auto flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-[#ea580c] hover:bg-orange-600 text-white transition-all shadow-md"
                    >
                      📥 Resume
                    </a>
                  </div>
                </div>

                <p className="border-t border-white/10 pt-4 text-center text-[11px] leading-relaxed text-white/55">
                  {personalInfo.hobbies}
                </p>
              </TiltCard>

            </div>
          </div>

          {/* ================= ACHIEVEMENTS UNLOCKED SECTION ================= */}
          <div className="mt-16 flex flex-col gap-8">
            <div className="flex flex-col gap-1">
              <span className="text-[#a76a3b] text-xs font-bold uppercase tracking-[0.25em] select-none">
                Achievements Unlocked
              </span>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-6 gap-x-4 gap-y-8 justify-center">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  onClick={() => playBeep(350, "triangle", 0.05)}
                  className="flex flex-col items-center text-center gap-3.5 cursor-pointer group"
                >
                  {/* Glowing badge container */}
                  <div className="relative mb-2">
                    {/* Outer glow background blur (animates on hover) */}
                    <div
                      className="absolute -inset-2 rounded-full blur-lg transition-all duration-300 group-hover:-inset-4 group-hover:blur-xl pointer-events-none"
                      style={{
                        background: `rgba(${ach.color}, 0.18)`,
                        opacity: 0.6,
                      }}
                    />
                    {/* Hover glowing ring border overlay (fades in on hover) */}
                    <div
                      className="absolute -inset-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md pointer-events-none"
                      style={{
                        background: `rgb(${ach.color})`,
                      }}
                    />
                    {/* Outer Ring Circle */}
                    <div
                      className="relative w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                      style={{
                        borderColor: `rgba(${ach.color}, 0.4)`,
                        background: `rgba(${ach.color}, 0.12)`,
                      }}
                    >
                      {/* Inner Circle */}
                      <div
                        className="w-10 h-10 rounded-full bg-[#1e1c1a] border flex items-center justify-center"
                        style={{
                          borderColor: `rgba(${ach.color}, 0.4)`,
                        }}
                      >
                        <span
                          className={`font-black uppercase tracking-wider select-none leading-none ${
                            ach.level.length > 3 ? "text-[8px] sm:text-[9px]" : "text-[11px] sm:text-xs"
                          }`}
                          style={{
                            color: `rgb(${ach.color})`,
                          }}
                        >
                          {ach.level}
                        </span>
                      </div>
                    </div>
                    {/* Bottom tab / ribbon */}
                    <div
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3.5 h-1.5 rounded-b-full transition-transform duration-300 group-hover:scale-125"
                      style={{
                        background: `rgba(${ach.color}, 0.4)`,
                      }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-[#cfc0ba]/90 group-hover:text-white transition-colors leading-tight max-w-[125px] select-none">
                    {ach.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>


      {/* ================= EXPERIENCE PATH TIMELINE (SAND MAP THEME) ================= */}
      <TreasureMap />

      {/* ================= PROJECTS LOG SECTION ================= */}
      <section id="projects" className="quest-log-section relative scroll-mt-20 bg-[#160b09] px-5 py-28 md:px-6 md:py-32 border-t border-white/5 overflow-hidden">

        {/* Floating particle background dots */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {Array.from({ length: 46 }).map((_, i) => (
            <div
              key={i}
              className={`quest-particle ${i % 2 === 0 ? "quest-particle-up" : "quest-particle-down"}`}
              style={{
                left: `${(i * 29 + 3) % 100}%`,
                top: `${(i * 47 + 4) % 100}%`,
                animationDelay: `${(i * 0.37) % 6}s`,
                animationDuration: `${7 + (i % 6)}s`,
              }}
            />
          ))}
        </div>

        <div className="pointer-events-none absolute left-1/2 top-20 h-64 w-[44rem] -translate-x-1/2 rounded-full bg-[#8a2e14]/10 blur-3xl" />

        <div className="max-w-5xl mx-auto flex flex-col gap-1 relative z-10">

          <div className="mx-auto mb-16 flex w-full max-w-3xl flex-col gap-2 md:items-start">
            <span className="text-[#d24949] text-xs font-bold uppercase tracking-[0.45em]">Quest Log</span>
            <h2 className="text-4xl md:text-5xl font-black font-serif text-[#f8f0ec]">Projects</h2>
            <p className="text-[#a9958e] text-sm md:text-base">legendary encounters conquered, each worth remembering.</p>
          </div>

          {/* Project List */}
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-0">
            {projects.map((proj, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="flex items-center justify-center pb-5" aria-hidden="true">
                  <div className="flex items-center gap-3 text-[#f28a00]">
                    <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#f28a00]/55" />
                    <span className="min-w-6 text-center text-sm font-black leading-none tracking-[0.2em]">{proj.tier}</span>
                    <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#f28a00]/55" />
                  </div>
                </div>

                {/* Project card */}
                <div
                  onClick={() => { setSelectedProject(proj); playBeep(480, "sine", 0.07); }}
                  className="quest-card group relative cursor-pointer rounded-xl border border-[#dfb1a5]/18 bg-[#190c0b]/78 p-5 shadow-[0_22px_70px_rgba(0,0,0,0.24)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#f28a00]/45 hover:bg-[#1d0d0c]/90 hover:shadow-[0_28px_90px_rgba(242,138,0,0.1)] md:p-10"
                >
                  <div className="pointer-events-none absolute inset-3" aria-hidden="true">
                    <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-[#b86b00]/70 transition-all duration-300 group-hover:h-6 group-hover:w-6 group-hover:border-[#f28a00]" />
                    <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-[#b86b00]/70 transition-all duration-300 group-hover:h-6 group-hover:w-6 group-hover:border-[#f28a00]" />
                    <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[#b86b00]/70 transition-all duration-300 group-hover:h-6 group-hover:w-6 group-hover:border-[#f28a00]" />
                    <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[#b86b00]/70 transition-all duration-300 group-hover:h-6 group-hover:w-6 group-hover:border-[#f28a00]" />
                  </div>

                  <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
                    {/* Thumbnail */}
                    <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-lg border border-[#f3b077]/20 bg-black/30 shadow-[0_12px_35px_rgba(0,0,0,0.28)] md:h-36 md:w-48">
                      <Image
                        src={proj.image}
                        alt={proj.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 192px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex min-w-0 flex-1 flex-col gap-4">
                      <h3 className="font-serif text-2xl font-black leading-tight text-[#fbf4ef] transition-colors group-hover:text-white md:text-3xl">{proj.title}</h3>
                      <p className="text-sm leading-relaxed text-[#cfc0ba] md:text-[15px]">{proj.shortDesc}</p>

                      <div className="flex flex-wrap items-center gap-2">
                        {proj.tech.map((t, i) => (
                          <span key={i} className="rounded-md border border-[#9f1f1f]/70 bg-[#5b1212]/45 px-3 py-1 text-xs font-medium text-[#d7ada5] transition-colors group-hover:border-[#b92323]/90 group-hover:text-[#f0c9c0]">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => { e.stopPropagation(); playBeep(520); }}
                            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#e8c6bd]/25 px-4 py-2 text-sm font-bold text-[#f5f0eb] transition-all hover:border-[#f28a00]/70 hover:bg-[#f28a00]/10 hover:text-white"
                          >
                            <ExternalLink size={14} /> Link
                          </a>
                        )}
                        {'demoUrl' in proj && proj.demoUrl && (
                          <a
                            href={proj.demoUrl as string}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => { e.stopPropagation(); playBeep(520); }}
                            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#e8c6bd]/25 px-4 py-2 text-sm font-bold text-[#f5f0eb] transition-all hover:border-[#f28a00]/70 hover:bg-[#f28a00]/10 hover:text-white"
                          >
                            <ExternalLink size={14} /> Demo Video
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Spacer between quest cards */}
                {idx < projects.length - 1 && (
                  <div className="h-12 md:h-14" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          {/* Side Quests */}
          <div className="mx-auto mt-20 flex w-full max-w-4xl flex-col gap-5">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px flex-1 bg-[#a12626]/45" />
              <span className="text-[10px] font-bold uppercase tracking-[0.55em] text-[#d24949]">Side Quests</span>
              <div className="h-px flex-1 bg-[#a12626]/45" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sideQuests.map((quest, idx) => (
                <TiltCard
                  key={idx}
                  onClick={() => { setSelectedSideQuest(quest); playBeep(320 + idx * 10, "sine", 0.04); }}
                  className="group relative min-h-[172px] cursor-pointer overflow-hidden rounded-xl border border-[#dfb1a5]/18 bg-[#190c0b]/78 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#f28a00]/45 hover:bg-[#1d0d0c]/90 hover:shadow-[0_24px_70px_rgba(242,138,0,0.08)]"
                >
                  <div className="pointer-events-none absolute inset-3" aria-hidden="true">
                    <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-[#b86b00]/60 transition-all duration-300 group-hover:h-5 group-hover:w-5 group-hover:border-[#f28a00]" />
                    <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-[#b86b00]/60 transition-all duration-300 group-hover:h-5 group-hover:w-5 group-hover:border-[#f28a00]" />
                  </div>
                  <div className="relative flex h-full flex-col justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <span className="text-[9px] uppercase font-bold tracking-[0.35em] text-[#f2a000]">Side Quest</span>
                      <h4 className="font-serif text-lg font-black leading-tight text-[#f8f0ec]">{quest.title}</h4>
                      <p className="text-sm text-[#b8a9a3] leading-relaxed line-clamp-3">{quest.desc}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {quest.tech.split(",").map((t, i) => (
                        <span key={i} className="rounded-md border border-[#9f1f1f]/60 bg-[#5b1212]/45 px-2.5 py-1 text-[10px] font-medium text-[#d7ada5]">
                          {t.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ================= PROJECT DETAIL MODAL ================= */}
      {selectedQuestDetail && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={closeQuestModal}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/78 backdrop-blur-md" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="group relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#dfb1a5]/20 bg-[#190c0b]/95 shadow-[0_35px_120px_rgba(0,0,0,0.65)]"
          >
            <div className="pointer-events-none absolute inset-3" aria-hidden="true">
              <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-[#b86b00]/70" />
              <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-[#b86b00]/70" />
              <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[#b86b00]/70" />
              <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[#b86b00]/70" />
            </div>

            {/* Close button */}
            <button
              onClick={closeQuestModal}
              className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-lg leading-none text-white/60 transition-all hover:bg-white/20 hover:text-white"
              aria-label="Close"
            >
              ×
            </button>

            <div className="relative flex flex-col gap-5 p-7 md:p-9">
              {/* Label */}
              <span className="text-[#f2a000] text-[10px] font-bold uppercase tracking-[0.45em]">{selectedQuestDetail.label}</span>

              {/* Title */}
              <h2 className="text-3xl font-black font-serif text-[#f8f0ec] -mt-2">{selectedQuestDetail.title}</h2>

              {/* Full description paragraphs */}
              <div className="flex flex-col gap-4">
                {selectedQuestDetail.paragraphs.map((para, i) => (
                  <p key={i} className="text-sm md:text-base text-[#cfc0ba] leading-relaxed">{para}</p>
                ))}
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {selectedQuestDetail.tech.map((t, i) => (
                  <span key={i} className="rounded-md border border-[#9f1f1f]/70 bg-[#5b1212]/45 px-3 py-1 text-xs font-medium text-[#d7ada5]">
                    {t}
                  </span>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-3 pt-1">
                {selectedQuestDetail.liveUrl && (
                  <a
                    href={selectedQuestDetail.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playBeep(520)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#f28a00] px-5 py-2 text-sm font-bold text-white shadow-lg shadow-[#f28a00]/20 transition-all hover:bg-[#ff980a]"
                  >
                    <ExternalLink size={14} /> Link
                  </a>
                )}
                {selectedQuestDetail.demoUrl && (
                  <a
                    href={selectedQuestDetail.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playBeep(520)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/12 bg-white/10 px-5 py-2 text-sm font-bold text-white transition-all hover:bg-white/15"
                  >
                    <ExternalLink size={14} /> Demo Video
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* ================= CONNECT SECTION (SAGE GREEN CARD GRID) ================= */}
      <section
        id="connect"
        className="scroll-mt-24 bg-[#eef6e8] bg-[radial-gradient(circle_at_52%_55%,rgba(255,239,158,0.22),transparent_24rem)] px-5 py-20 text-[#062713] md:py-[84px]"
      >
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.48em] text-[#a07a2d]">Treasure Found</span>
            <h2 className="text-4xl font-black leading-none text-[#063b19] md:text-[46px]">Let&apos;s Connect</h2>
            <p className="text-sm font-medium text-[#8da37d]">take what you need, adventurer.</p>
          </div>

          <div className="mt-11 grid w-full max-w-[770px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {contactCards.map((card) => (
              <a
                key={card.title}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={card.href.startsWith("http") ? "noreferrer" : undefined}
                onClick={(event) => {
                  if (card.href === "#") event.preventDefault();
                  playBeep(520);
                }}
                className={`group flex min-h-[200px] flex-col items-center justify-between rounded-[14px] border-2 border-[#e6eadd] bg-white px-3.5 py-7 text-center shadow-[0_1px_0_rgba(6,39,19,0.03),0_18px_34px_rgba(6,39,19,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_42px_rgba(6,39,19,0.08)] focus-visible:outline-none ${card.borderClass}`}
                title={card.title}
              >
                <span className={`flex h-9 w-9 items-center justify-center [&_svg]:!h-8 [&_svg]:!w-8 ${card.iconClass}`} aria-hidden="true">
                  {renderContactIcon(card.icon)}
                </span>
                <span className="flex flex-col items-center gap-1">
                  <span className="text-[18px] font-bold leading-none text-[#062713]">{card.title}</span>
                  <span className="min-h-[30px] max-w-[92px] text-[11px] font-medium leading-tight text-[#9eb192]">{card.desc}</span>
                </span>
                <span className={`rounded-full px-3.5 py-2 text-xs font-bold leading-none tracking-[0.02em] ${card.actionClass}`}>
                  {card.action}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER SECTION ================= */}
      <footer className="relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden border-t border-[#eef6e80f] bg-[#001c08] bg-[radial-gradient(circle_at_95%_95%,rgba(245,164,0,0.12),transparent_10rem),radial-gradient(circle_at_5%_105%,rgba(72,119,61,0.12),transparent_11rem)] px-6 py-16 text-center">
        {footerFireflies.map((firefly, index) => (
          <span
            key={index}
            className="absolute rounded-full bg-[#ffc41f] shadow-[0_0_10px_rgba(255,196,31,0.9),0_0_24px_rgba(255,196,31,0.22)] animate-[footer-firefly-drift_5.6s_ease-in-out_infinite]"
            style={{
              left: firefly.left,
              top: firefly.top,
              width: firefly.size,
              height: firefly.size,
              animationDelay: firefly.delay,
            }}
            aria-hidden="true"
          />
        ))}

        <div className="relative z-10 mb-8 h-10 w-10 drop-shadow-[0_0_16px_rgba(255,184,0,0.25)]" aria-hidden="true">
          <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
            <ellipse className="animate-[campfire-glow-pulse_2.2s_ease-in-out_infinite]" cx="32" cy="40" rx="22" ry="12" fill="#ffb800" opacity="0.14" />
            <path d="M20 50H44" stroke="#9a6b2b" strokeWidth="4" strokeLinecap="round" />
            <path d="M25 54H39" stroke="#5f421f" strokeWidth="3" strokeLinecap="round" />
            <path className="animate-[campfire-flicker_1.6s_ease-in-out_infinite]" d="M32 8C38 19 46 25 45 36C44 45 37 50 32 50C27 50 20 45 19 36C18 25 28 19 32 8Z" fill="#ff6b18" />
            <path className="animate-[campfire-flicker_1.2s_ease-in-out_0.18s_infinite]" d="M32 19C37 27 40 31 39 38C38 44 35 47 32 47C29 47 26 44 25 38C24 31 29 27 32 19Z" fill="#ffb800" />
            <path className="animate-[campfire-flicker_0.9s_ease-in-out_0.32s_infinite]" d="M32 29C35 34 36 37 36 41C35 44 33 46 32 46C31 46 29 44 28 41C28 37 30 34 32 29Z" fill="#fff2b8" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-wrap justify-center gap-3 fill-[#9aa596]">
          {[
            { title: "LinkedIn", href: socialLinks.linkedin, icon: <LinkedInIcon /> },
            { title: "Email", href: socialLinks.email, icon: <MailIcon /> },
            { title: "GitHub", href: socialLinks.github, icon: <GithubIcon /> },
            { title: "YouTube", href: socialLinks.youtube, icon: <YoutubeIcon /> },
            { title: "X", href: socialLinks.twitter, icon: <TwitterIcon /> },
            { title: "Instagram", href: socialLinks.instagram, icon: <InstagramIcon /> },
          ].map((item) => (
            <a
              key={item.title}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              onClick={() => playBeep(420)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#eef6e81f] bg-white/[0.06] text-[#eef6e861] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#eef6e847] hover:bg-white/10 hover:text-[#eef6e8cc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eef6e847] [&_svg]:!h-4 [&_svg]:!w-4"
              title={item.title}
            >
              {item.icon}
            </a>
          ))}
        </div>

        <p className="relative z-10 mt-8 text-sm font-medium text-[#aebba8]/45">{personalInfo.footerTagline}</p>
        <p className="relative z-10 mt-3 text-[11px] text-[#aebba8]/28">© {new Date().getFullYear()} {personalInfo.footerCopyright}</p>
      </footer>

      {/* Floating Chatbot Assistant */}
      <Chatbot playBeep={playBeep} />

    </div>
  );
}
