"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";

// --- Types ---
interface Experience {
  company: string;
  role: string;
  period: string;
  url: string;
  description: string;
  highlights: string[];
  tech: string[];
}

interface MapStop {
  company: string;
  role: string;
  period: string;
  description: string;
  url: string;
  level: number;
  x: number;
  y: number;
  tech: string[];
  current?: boolean;
}

// --- Experiences Database ---
const experiences: Experience[] = [
  {
    company: "Navi",
    role: "SDE I — Backend",
    period: "Jul 2025 — Present",
    url: "https://navi.com",
    description: "Building scalable backend systems in Java and Kotlin for credit underwriting strategies driving millions in revenue. Contributed to the re-architecture of a high-scale Customer Device Service (~100K RPM), reducing infrastructure costs by over 50%, and built an end-to-end QA testing suite to strengthen underwriting reliability. Also supported migration of services from AWS to OCI while maintaining reliability and compliance, and improved alerting and monitoring to enhance operational visibility and stability.",
    highlights: [
      "Building scalable backend systems in Java & Kotlin for credit underwriting strategies driving millions in revenue",
      "Led service migration from AWS to OCI, ensuring reliability and compliance",
      "Improved alerting and monitoring systems for operational stability"
    ],
    tech: ["Java", "Kotlin", "Spring Boot", "PostgreSQL", "AWS", "OCI", "Kafka"]
  },
  {
    company: "Scapia",
    role: "Data Science & Backend Intern",
    period: "May 2024 — Dec 2024",
    url: "https://www.scapia.cards",
    description: "Developed a Credit Fraud Risk Analysis API in Spring Boot for real-time fraud scoring during onboarding. Built a Merchant Mapping Automation Tool that grew unique mappings from 800 to 32,500 while reducing maintenance by 90%. Designed the Smart Forex Experience with real-time currency limits, transaction analysis, and trip summaries.",
    highlights: [
      "Built Credit Fraud Risk Analysis API in Spring Boot for real-time fraud scoring during onboarding",
      "Created Merchant Mapping Tool — grew unique mappings from 800 to 32,500, reducing maintenance by 90%",
      "Designed Smart Forex Experience with real-time currency limits, transaction analysis, and trip summaries"
    ],
    tech: ["Java", "Spring Boot", "PostgreSQL", "AWS", "Python", "Data Pipelines"]
  },
  {
    company: "Scapia",
    role: "Engineering Intern",
    period: "Jun 2023 — Jul 2023",
    url: "https://www.scapia.cards",
    description: "Optimized PDF generation using Dart and Spring Boot, cutting latency by 90% — the service is now used daily for all booking and cancellation PDFs. Built and optimized Flutter app flows with Mixpanel analytics and Firebase Remote Config.",
    highlights: [
      "Optimized PDF generation with Dart & Spring Boot — 90% latency reduction, now used daily for all booking PDFs",
      "Built and optimized Flutter app flows with Mixpanel analytics and Firebase Remote Config"
    ],
    tech: ["Dart", "Flutter", "Spring Boot", "Mixpanel", "Firebase Remote Config"]
  },
  {
    company: "Scapia",
    role: "Engineering Intern",
    period: "Jul 2022 — Aug 2022",
    url: "https://www.scapia.cards",
    description: "Contributed to the beta version of the Scapia app by developing initial screens and features in Flutter. Implemented app flavors for seamless switching between Production and Sandbox environments.",
    highlights: [
      "Developed initial screens and features for the Scapia beta app in Flutter",
      "Implemented app flavors for seamless Production/Sandbox environment switching"
    ],
    tech: ["Dart", "Flutter", "Android"]
  },
  {
    company: "Cisco",
    role: "Student Intern",
    period: "Jul 2019 — Jun 2020",
    url: "https://cisco.com",
    description: "Selected as part of a 6-member team representing my school. Built a desktop application using Python and SQL for scheduling substitute teachers when regular staff were unavailable.",
    highlights: [
      "Built a Python & SQL desktop app for scheduling substitute teachers, selected as part of a 6-member school team"
    ],
    tech: ["Python", "SQL", "Desktop Apps"]
  }
];

// --- Map Positions & Configuration ---
const H: MapStop[] = [
  {
    company: "Cisco",
    role: experiences[4].role,
    period: experiences[4].period,
    description: experiences[4].description,
    url: experiences[4].url,
    level: 16,
    x: 180,
    y: 1360,
    tech: ["Python", "SQL"]
  },
  {
    company: "Scapia",
    role: experiences[3].role,
    period: experiences[3].period,
    description: experiences[3].description,
    url: experiences[3].url,
    level: 18,
    x: 780,
    y: 1100,
    tech: ["Flutter", "Dart"]
  },
  {
    company: "Scapia",
    role: experiences[2].role,
    period: experiences[2].period,
    description: experiences[2].description,
    url: experiences[2].url,
    level: 19,
    x: 220,
    y: 800,
    tech: ["Flutter", "Dart", "Spring Boot"]
  },
  {
    company: "Scapia",
    role: experiences[1].role,
    period: experiences[1].period,
    description: experiences[1].description,
    url: experiences[1].url,
    level: 20,
    x: 750,
    y: 500,
    tech: ["Spring Boot", "Java", "Python", "PostgreSQL"]
  },
  {
    company: "Navi",
    role: experiences[0].role,
    period: experiences[0].period,
    description: experiences[0].description,
    url: experiences[0].url,
    level: 21,
    x: 350,
    y: 230,
    current: true,
    tech: ["Java", "Kotlin", "AWS", "PostgreSQL"]
  }
];

// Order to render "Campsites Along the Trail" in the sidebar (Navi -> Cisco)
const campsitesOrder = [4, 3, 2, 1, 0];

// Theme colors for "You are here" stop
const ACTIVE_BG = "rgba(26,122,109,0.15)";
const ACTIVE_COLOR = "#1A7A6D";

// --- Sub-components ---

const CompassRose = React.memo(() => {
  return (
    <g transform="translate(880, 1300)">
      <circle cx="0" cy="0" r="40" fill="none" stroke="#8B6F47" strokeWidth="1.5" opacity="0.4" />
      <circle cx="0" cy="0" r="35" fill="none" stroke="#8B6F47" strokeWidth="0.5" opacity="0.3" />
      <polygon points="0,-32 -4,-8 4,-8" fill="#8B6F47" opacity="0.6" />
      <polygon points="0,32 -4,8 4,8" fill="#8B6F47" opacity="0.3" />
      <polygon points="-32,0 -8,-4 -8,4" fill="#8B6F47" opacity="0.3" />
      <polygon points="32,0 8,-4 8,4" fill="#8B6F47" opacity="0.3" />
      <text x="0" y="-42" textAnchor="middle" fill="#8B6F47" fontSize="10" fontWeight="bold" opacity="0.5">N</text>
      <text x="0" y="52" textAnchor="middle" fill="#8B6F47" fontSize="10" fontWeight="bold" opacity="0.5">S</text>
      <text x="-48" y="4" textAnchor="middle" fill="#8B6F47" fontSize="10" fontWeight="bold" opacity="0.5">W</text>
      <text x="48" y="4" textAnchor="middle" fill="#8B6F47" fontSize="10" fontWeight="bold" opacity="0.5">E</text>
      <circle cx="0" cy="0" r="3" fill="#8B6F47" opacity="0.5" />
    </g>
  );
});
CompassRose.displayName = "CompassRose";

const MapDecorations = React.memo(() => {
  return (
    <>
      <g transform="translate(100, 1030)" opacity="0.25">
        <line x1="0" y1="0" x2="0" y2="30" stroke="#5C4A3A" strokeWidth="3" />
        <ellipse cx="-8" cy="-2" rx="12" ry="5" fill="#5C6B3A" transform="rotate(-30 -8 -2)" />
        <ellipse cx="8" cy="-4" rx="10" ry="4" fill="#5C6B3A" transform="rotate(25 8 -4)" />
        <ellipse cx="0" cy="-6" rx="11" ry="4.5" fill="#6B7B4A" transform="rotate(-5 0 -6)" />
      </g>
      <g transform="translate(900, 700)" opacity="0.2">
        <line x1="0" y1="0" x2="0" y2="25" stroke="#5C4A3A" strokeWidth="2.5" />
        <ellipse cx="-7" cy="-2" rx="10" ry="4" fill="#5C6B3A" transform="rotate(-25 -7 -2)" />
        <ellipse cx="6" cy="-3" rx="9" ry="3.5" fill="#5C6B3A" transform="rotate(30 6 -3)" />
      </g>
      <g opacity="0.15">
        <polygon points="50,500 80,400 110,500" fill="#8B6F47" />
        <polygon points="75,500 100,416 125,500" fill="#7A5F3A" />
        <polygon points="920,250 950,166 980,250" fill="#8B6F47" />
        <polygon points="940,250 965,184 990,250" fill="#7A5F3A" />
      </g>
      <g opacity="0.15">
        <path d="M0,1484 Q30,1466 60,1484 Q90,1500 120,1484 Q150,1466 180,1484 Q210,1500 240,1484 Q270,1466 300,1484 Q330,1500 360,1484 Q390,1466 420,1484 Q450,1500 480,1484 Q510,1466 540,1484 Q570,1500 600,1484 Q630,1466 660,1484 Q690,1500 720,1484 Q750,1466 780,1484 Q810,1500 840,1484 Q870,1466 900,1484 Q930,1500 960,1484 Q990,1466 1000,1484" fill="none" stroke="#6B8FBF" strokeWidth="2" />
        <path d="M0,1496 Q40,1480 80,1496 Q120,1510 160,1496 Q200,1480 240,1496 Q280,1510 320,1496 Q360,1480 400,1496 Q440,1510 480,1496 Q520,1480 560,1496 Q600,1510 640,1496 Q680,1480 720,1496 Q760,1510 800,1496 Q840,1480 880,1496 Q920,1510 960,1496 Q1000,1480 1000,1496" fill="none" stroke="#6B8FBF" strokeWidth="1.5" />
      </g>
      <g transform="translate(700, 1430)" opacity="0.2">
        <path d="M-15,0 Q-12,-8 0,-10 Q12,-8 15,0 Z" fill="#5C4A3A" />
        <line x1="0" y1="-10" x2="0" y2="-28" stroke="#5C4A3A" strokeWidth="1.5" />
        <path d="M0,-28 Q8,-22 0,-14" fill="#8B6F47" opacity="0.6" />
        <line x1="-10" y1="-2" x2="10" y2="-2" stroke="#5C4A3A" strokeWidth="1" />
      </g>
      <g opacity="0.12">
        <path d="M400,1450 Q420,1425 440,1444 Q460,1462 480,1440 Q500,1419 520,1444 Q530,1456 535,1444" fill="none" stroke="#5C6B3A" strokeWidth="3" strokeLinecap="round" />
        <circle cx="535" cy="1438" r="4" fill="#5C6B3A" />
        <circle cx="533" cy="1435" r="1" fill="#3A2A1A" />
      </g>
      <g transform="translate(320, 1450)" opacity="0.15">
        <circle cx="0" cy="-12" r="4" fill="none" stroke="#5C4A3A" strokeWidth="1.5" />
        <line x1="0" y1="-8" x2="0" y2="8" stroke="#5C4A3A" strokeWidth="1.5" />
        <path d="M-8,8 Q0,14 8,8" fill="none" stroke="#5C4A3A" strokeWidth="1.5" />
        <line x1="-4" y1="-4" x2="4" y2="-4" stroke="#5C4A3A" strokeWidth="1.5" />
      </g>
      <g transform="translate(600, 84)" opacity="0.2">
        <rect x="-10" y="-4" width="20" height="12" rx="2" fill="#8B6F47" />
        <rect x="-10" y="-8" width="20" height="6" rx="2" fill="#A07850" />
        <line x1="-10" y1="-2" x2="10" y2="-2" stroke="#5C4A3A" strokeWidth="0.8" />
        <rect x="-2" y="-4" width="4" height="4" rx="1" fill="#FFB800" opacity="0.6" />
      </g>
      <g transform="translate(500, 970)" opacity="0.12">
        <line x1="-12" y1="-12" x2="12" y2="12" stroke="#5C4A3A" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="-12" x2="-12" y2="12" stroke="#5C4A3A" strokeWidth="2" strokeLinecap="round" />
        <circle cx="0" cy="0" r="3" fill="none" stroke="#5C4A3A" strokeWidth="1" />
      </g>
      <g opacity="0.1">
        <path d="M20,20 Q20,50 40,50 Q20,50 20,80" fill="none" stroke="#5C4A3A" strokeWidth="2" />
        <path d="M20,20 Q50,20 50,40 Q50,20 80,20" fill="none" stroke="#5C4A3A" strokeWidth="2" />
        <circle cx="20" cy="20" r="3" fill="#5C4A3A" />
        <path d="M980,1475 Q980,1434 960,1434 Q980,1434 980,1391" fill="none" stroke="#5C4A3A" strokeWidth="2" />
        <path d="M980,1475 Q950,1475 950,1450 Q950,1475 920,1475" fill="none" stroke="#5C4A3A" strokeWidth="2" />
        <circle cx="980" cy="1475" r="3" fill="#5C4A3A" />
      </g>
      <g transform="translate(180, 1460)" opacity="0.18">
        <ellipse cx="0" cy="0" rx="18" ry="6" fill="#C4A77D" />
        <line x1="2" y1="-2" x2="2" y2="-16" stroke="#5C4A3A" strokeWidth="1.5" />
        <ellipse cx="-3" cy="-14" rx="7" ry="3" fill="#5C6B3A" transform="rotate(-20 -3 -14)" />
        <ellipse cx="5" cy="-15" rx="6" ry="2.5" fill="#6B7B4A" transform="rotate(15 5 -15)" />
      </g>
      <g transform="translate(140, 900)" opacity="0.1">
        <circle cx="0" cy="0" r="8" fill="#8B6F47" />
        <circle cx="-3" cy="-1" r="2" fill="#C4A77D" />
        <circle cx="3" cy="-1" r="2" fill="#C4A77D" />
        <path d="M-2,4 L0,3 L2,4" fill="none" stroke="#C4A77D" strokeWidth="1" />
      </g>
      <g opacity="0.08">
        <circle cx="300" cy="1234" r="2" fill="#5C4A3A" />
        <circle cx="310" cy="1225" r="2" fill="#5C4A3A" />
        <circle cx="450" cy="1184" r="2" fill="#5C4A3A" />
        <circle cx="460" cy="1175" r="2" fill="#5C4A3A" />
        <circle cx="600" cy="1166" r="2" fill="#5C4A3A" />
        <circle cx="610" cy="1159" r="2" fill="#5C4A3A" />
        <circle cx="450" cy="866" r="2" fill="#5C4A3A" />
        <circle cx="440" cy="859" r="2" fill="#5C4A3A" />
        <circle cx="350" cy="816" r="2" fill="#5C4A3A" />
        <circle cx="340" cy="809" r="2" fill="#5C4A3A" />
        <circle cx="500" cy="584" r="2" fill="#5C4A3A" />
        <circle cx="510" cy="575" r="2" fill="#5C4A3A" />
        <circle cx="550" cy="400" r="2" fill="#5C4A3A" />
        <circle cx="540" cy="391" r="2" fill="#5C4A3A" />
      </g>
      <text x="800" y="916" fill="#8B6F47" fontSize="9" fontStyle="italic" opacity="0.12" transform="rotate(5 800 916)">
        Terra Incognita
      </text>
      <g transform="translate(850, 1200)" opacity="0.2">
        <line x1="0" y1="0" x2="0" y2="28" stroke="#5C4A3A" strokeWidth="2.5" />
        <ellipse cx="-7" cy="-2" rx="11" ry="4.5" fill="#5C6B3A" transform="rotate(-25 -7 -2)" />
        <ellipse cx="7" cy="-4" rx="9" ry="3.5" fill="#6B7B4A" transform="rotate(20 7 -4)" />
        <ellipse cx="0" cy="-5" rx="10" ry="4" fill="#5C6B3A" transform="rotate(-8 0 -5)" />
      </g>
      <g transform="translate(450, 1300)" opacity="0.18">
        <line x1="0" y1="0" x2="0" y2="22" stroke="#5C4A3A" strokeWidth="2" />
        <ellipse cx="-6" cy="-2" rx="9" ry="3.5" fill="#5C6B3A" transform="rotate(-30 -6 -2)" />
        <ellipse cx="5" cy="-3" rx="8" ry="3" fill="#6B7B4A" transform="rotate(25 5 -3)" />
      </g>
      <g transform="translate(650, 600)" opacity="0.22">
        <line x1="0" y1="0" x2="0" y2="26" stroke="#5C4A3A" strokeWidth="2.5" />
        <ellipse cx="-8" cy="-2" rx="11" ry="4" fill="#5C6B3A" transform="rotate(-28 -8 -2)" />
        <ellipse cx="7" cy="-4" rx="10" ry="4" fill="#5C6B3A" transform="rotate(22 7 -4)" />
        <ellipse cx="0" cy="-5" rx="9" ry="3.5" fill="#6B7B4A" transform="rotate(-5 0 -5)" />
      </g>
      <g transform="translate(50, 350)" opacity="0.18">
        <line x1="0" y1="0" x2="0" y2="24" stroke="#5C4A3A" strokeWidth="2" />
        <ellipse cx="-6" cy="-1" rx="9" ry="3.5" fill="#5C6B3A" transform="rotate(-20 -6 -1)" />
        <ellipse cx="6" cy="-3" rx="8" ry="3" fill="#6B7B4A" transform="rotate(30 6 -3)" />
      </g>
      <g transform="translate(930, 450)" opacity="0.15">
        <line x1="0" y1="0" x2="0" y2="20" stroke="#5C4A3A" strokeWidth="2" />
        <ellipse cx="-5" cy="-2" rx="8" ry="3" fill="#5C6B3A" transform="rotate(-22 -5 -2)" />
        <ellipse cx="5" cy="-3" rx="7" ry="2.5" fill="#6B7B4A" transform="rotate(28 5 -3)" />
      </g>
      <g opacity="0.15">
        <polygon points="800,650 830,560 860,650" fill="#8B6F47" />
        <polygon points="820,650 845,576 870,650" fill="#7A5F3A" />
        <polygon points="30,200 55,130 80,200" fill="#8B6F47" />
        <polygon points="45,200 65,145 85,200" fill="#7A5F3A" />
        <polygon points="700,150 725,80 750,150" fill="#8B6F47" />
        <polygon points="715,150 735,96 755,150" fill="#7A5F3A" />
        <polygon points="500,1200 535,1110 570,1200" fill="#8B6F47" />
        <polygon points="520,1200 545,1126 575,1200" fill="#7A5F3A" />
      </g>
      <g transform="translate(550, 1470)" opacity="0.16">
        <ellipse cx="0" cy="0" rx="22" ry="7" fill="#C4A77D" />
        <line x1="-4" y1="-2" x2="-4" y2="-14" stroke="#5C4A3A" strokeWidth="1.5" />
        <ellipse cx="-8" cy="-12" rx="6" ry="2.5" fill="#5C6B3A" transform="rotate(-15 -8 -12)" />
        <ellipse cx="0" cy="-13" rx="5" ry="2" fill="#6B7B4A" transform="rotate(10 0 -13)" />
        <line x1="8" y1="-2" x2="8" y2="-10" stroke="#5C4A3A" strokeWidth="1" />
        <ellipse cx="5" cy="-9" rx="5" ry="2" fill="#5C6B3A" transform="rotate(-10 5 -9)" />
      </g>
      <g transform="translate(880, 1460)" opacity="0.14">
        <ellipse cx="0" cy="0" rx="15" ry="5" fill="#C4A77D" />
        <line x1="0" y1="-2" x2="0" y2="-12" stroke="#5C4A3A" strokeWidth="1.5" />
        <ellipse cx="-4" cy="-10" rx="6" ry="2.5" fill="#5C6B3A" transform="rotate(-18 -4 -10)" />
        <ellipse cx="4" cy="-11" rx="5" ry="2" fill="#6B7B4A" transform="rotate(12 4 -11)" />
      </g>
      <g transform="translate(60, 1470)" opacity="0.15">
        <ellipse cx="0" cy="0" rx="14" ry="5" fill="#C4A77D" />
        <line x1="0" y1="-2" x2="0" y2="-11" stroke="#5C4A3A" strokeWidth="1" />
        <ellipse cx="-3" cy="-9" rx="5" ry="2" fill="#5C6B3A" transform="rotate(-12 -3 -9)" />
        <ellipse cx="3" cy="-10" rx="4" ry="1.5" fill="#6B7B4A" transform="rotate(15 3 -10)" />
      </g>
    </>
  );
});
MapDecorations.displayName = "MapDecorations";

// --- Fade In Component for Scroll Reveals ---
const ScrollReveal = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
};

// --- Main component ---

export function TreasureMap() {
  const [activeStop, setActiveStop] = useState<number | null>(null);
  const [shipPos, setShipPos] = useState<{ x: number; y: number; angle: number } | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  
  const totalLength = useRef<number>(0);
  const startLen = useRef<number>(0);
  const endLen = useRef<number>(0);

  // Scroll Progress tracker using framer-motion useScroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const handleStopClick = useCallback((e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setActiveStop(prev => (prev === index ? null : index));
  }, []);

  // Initialize path coordinates and start/end boundaries on mount
  useEffect(() => {
    if (pathRef.current) {
      try {
        const path = pathRef.current;
        const total = path.getTotalLength();
        totalLength.current = total;

        const ys = H.map(item => item.y);
        const minY = Math.min(...ys); // Navi: 230
        const maxY = Math.max(...ys); // Cisco: 1360

        let closestToMin = { len: 0, dy: Infinity };
        let closestToMax = { len: 0, dy: Infinity };

        // Sample 600 points on the path to align starting and ending scroll positions
        for (let i = 0; i <= 600; i++) {
          const length = (total * i) / 600;
          const pt = path.getPointAtLength(length);
          const dyMin = Math.abs(pt.y - minY);
          const dyMax = Math.abs(pt.y - maxY);

          if (dyMin < closestToMin.dy) {
            closestToMin = { len: length, dy: dyMin };
          }
          if (dyMax < closestToMax.dy) {
            closestToMax = { len: length, dy: dyMax };
          }
        }

        startLen.current = closestToMin.len; // Navi length (around top of map)
        endLen.current = closestToMax.len;   // Cisco length (around bottom of map)

        // Initialize ship position at Navi
        const initialPt = path.getPointAtLength(startLen.current);
        const aheadPt = path.getPointAtLength(startLen.current + 2);
        const initialAngle = Math.atan2(aheadPt.y - initialPt.y, aheadPt.x - initialPt.x) * (180 / Math.PI);
        setShipPos({ x: initialPt.x, y: initialPt.y, angle: initialAngle });
      } catch (err) {
        console.error("Error calculating path layout", err);
      }
    }
  }, []);

  // Update ship position when scroll changes
  useEffect(() => {
    const path = pathRef.current;
    if (!path || !totalLength.current) return;

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      // Map scroll progress (0.3 -> 0.8) to the active path range
      const progress = Math.min(1, Math.max(0, (latest - 0.3) / 0.5));
      try {
        const targetLen = startLen.current + (endLen.current - startLen.current) * progress;
        const pt = path.getPointAtLength(targetLen);

        // Look slightly ahead to calculate ship heading angle
        const aheadLen = Math.min(totalLength.current, targetLen + 2);
        const aheadPt = path.getPointAtLength(aheadLen);
        const angle = Math.atan2(aheadPt.y - pt.y, aheadPt.x - pt.x) * (180 / Math.PI);

        setShipPos({ x: pt.x, y: pt.y, angle: angle });
      } catch (err) {}
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="treasure-map-bg relative -mt-px overflow-hidden pb-16 sm:pb-0 text-[#2c1d11]"
    >
      {/* Vignette Shadow Overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          boxShadow: "inset 0 0 120px 40px rgba(60,40,20,0.7), inset 0 0 60px 20px rgba(30,20,10,0.4)"
        }}
      />

      {/* Header Section */}
      <div className="max-w-4xl mx-auto px-6 pt-16 pb-6 lg:pb-2 relative z-20">
        <ScrollReveal>
          <p className="text-xs font-medium uppercase tracking-[0.3em] mb-3 text-[#3A2A1A]">
            Journey So Far
          </p>
          <h2 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl mb-2 text-[#3A2A1A]">
            Experience
          </h2>
          <p className="text-lg mb-2 text-[#5c4a3a]/80 italic">
            Every stop, a story. Every role, a relic.
          </p>
          <p className="lg:hidden text-sm italic mb-4 text-[#3A2A1A]">
            tap a stop to explore
          </p>
        </ScrollReveal>
      </div>

      {/* Map Content */}
      <div className="max-w-7xl mx-auto px-4 pb-8 lg:pb-16 z-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 lg:gap-10 items-center">
          
          {/* Map Column */}
          <div className="relative">
            <div
              className="relative w-full"
              style={{ aspectRatio: "1000 / 1500" }}
              onClick={() => setActiveStop(null)}
            >
              {/* Static Decorations Background SVG */}
              <svg viewBox="0 0 1000 1500" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
                <MapDecorations />
                <CompassRose />
              </svg>

              {/* Path SVG */}
              <svg viewBox="0 0 1000 1500" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
                {/* Main Path */}
                <path
                  ref={pathRef}
                  d="M180,1360 C300,1230 700,1300 780,1100 C850,884 280,934 220,800 C160,650 700,634 750,500 C800,350 400,300 350,230"
                  fill="none"
                  stroke="#8B6F47"
                  strokeWidth="3"
                  strokeDasharray="12 6"
                  strokeLinecap="round"
                  opacity="0.6"
                />
                {/* Dash ending path pointing to future */}
                <path
                  d="M350,230 C300,166 480,84 550,50"
                  fill="none"
                  stroke="#8B6F47"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                  strokeLinecap="round"
                  opacity="0.25"
                />
              </svg>

              {/* Ship and Stops Layers */}
              <div className="absolute inset-0">
                {/* Ship Sprite */}
                {shipPos && (
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center pointer-events-none"
                    style={{
                      left: `${shipPos.x / 10}%`,
                      top: `${(shipPos.y / 1500) * 100}%`
                    }}
                  >
                    <svg
                      viewBox="0 0 40 40"
                      className="w-12 h-12 drop-shadow-[0_0_14px_rgba(255,184,150,0.45)]"
                    >
                      <ellipse cx="20" cy="27" rx="9" ry="3.2" fill="#0F2A3A" opacity="0.7" />
                      <path d="M10 23 C12 27 15 30 20 30 C25 30 28 27 30 23 Z" fill="#5C4A3A" />
                      <path d="M11 23.5 C13 26 16 27.5 20 27.5 C24 27.5 27 26 29 23.5" stroke="#D4B896" strokeWidth="0.7" fill="none" opacity="0.7" />
                      <rect x="19" y="11.5" width="2" height="11.5" rx="0.7" fill="#3A2A1A" />
                      <path d="M21 13 L28 17 L21 19 Z" fill="#F5E6D0" />
                      <path d="M19 11.5 L15 11 L19 9.3 Z" fill="#C0392B" />
                    </svg>
                  </div>
                )}

                {/* Render stops dynamically */}
                {H.map((stop, idx) => (
                  <div
                    key={idx}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-30 animate-float-boat"
                    style={{
                      left: `${stop.x / 10}%`,
                      top: `${(stop.y / 1500) * 100}%`,
                      animationDelay: `${idx * 0.4}s`
                    }}
                  >
                    {/* Level Badge */}
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#3A2A1A]/80 text-[#D4B896] text-[11px] lg:text-[10px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap pointer-events-none shadow-sm">
                      Lv. {stop.level}
                    </span>
                    {/* Shadow underneath */}
                    <div
                      className="absolute top-1 left-1/2 -translate-x-1/2 w-8 h-3 rounded-full blur-sm pointer-events-none hidden lg:block"
                      style={{ background: "rgba(60,40,20,0.25)" }}
                    />
                    {/* Interactive Marker Button */}
                    <button
                      onClick={(e) => handleStopClick(e, idx)}
                      className={`w-12 h-12 lg:w-11 lg:h-11 rounded-full border-2 flex items-center justify-center font-serif font-bold text-lg lg:text-base transition-all duration-200 cursor-pointer ${
                        stop.current
                          ? "border-[#1A7A6D] text-[#1A7A6D]"
                          : "bg-[#5C4A3A] border-[#8B6F47] text-[#FFF8F0]"
                      } ${
                        activeStop === idx
                          ? "scale-125 ring-2 ring-[#FFB800]/50 ring-offset-1 ring-offset-transparent"
                          : "hover:scale-110"
                      }`}
                      style={
                        stop.current
                          ? {
                              background: ACTIVE_BG,
                              borderColor: ACTIVE_COLOR,
                              color: ACTIVE_COLOR,
                              boxShadow: "0 0 12px rgba(26,122,109,0.25)"
                            }
                          : undefined
                      }
                    >
                      {stop.company[0]}
                    </button>
                    {/* Labels below */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 flex flex-col items-center pointer-events-none">
                      <span className="lg:hidden text-xs font-semibold text-[#3A2A1A] whitespace-nowrap">
                        {stop.company}
                      </span>
                      <span className="lg:hidden text-[10px] font-medium text-[#3A2A1A]/70 whitespace-nowrap">
                        {stop.period}
                      </span>
                      <span className="hidden lg:block text-[11px] font-semibold text-[#5C4A3A]/70 whitespace-nowrap">
                        {stop.company}
                      </span>
                      <span className="hidden lg:block text-[10px] font-medium text-[#3A2A1A]/55 whitespace-nowrap">
                        {stop.period}
                      </span>
                      {stop.current && (
                        <span
                          className="text-[10px] lg:text-[9px] font-bold italic whitespace-nowrap mt-0.5"
                          style={{ color: ACTIVE_COLOR }}
                        >
                          You are here
                        </span>
                      )}
                    </div>
                  </div>
                ))}

                {/* Final What's Next Destination Spot */}
                <div
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center pointer-events-none"
                  style={{ left: "55%", top: `${(50 / 1500) * 100}%` }}
                >
                  <div className="relative w-14 h-14 lg:w-12 lg:h-12">
                    <div className="absolute -inset-3 rounded-full bg-[#FFB800]/15 treasure-glow" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-[80%] h-[3px] bg-[#C0392B] rounded-full rotate-45 absolute" />
                      <div className="w-[80%] h-[3px] bg-[#C0392B] rounded-full -rotate-45 absolute" />
                    </div>
                    <span className="absolute inset-0 flex items-center justify-center text-[#FFB800] font-serif font-bold text-xl lg:text-lg drop-shadow-sm">
                      ?
                    </span>
                  </div>
                  <span className="text-[#8B6F47] text-xs lg:text-[11px] font-bold italic mt-1.5 whitespace-nowrap">
                    What&apos;s next?
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Campsites Sidebar List */}
          <div className="hidden lg:flex flex-col gap-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B6F47] mb-1">
              Campsites Along the Trail
            </p>
            {campsitesOrder.map((idx) => {
              const stop = H[idx];
              return (
                <div
                  key={idx}
                  className={`rounded-xl p-4 border transition-all duration-200 cursor-default ${
                    activeStop === idx
                      ? "bg-[#FFF8F0] border-[#8B6F47] shadow-lg scale-[1.03]"
                      : "bg-[#FFF8F0]/85 border-[#D4B896]/50 hover:bg-[#FFF8F0]"
                  }`}
                  onMouseEnter={() => setActiveStop(idx)}
                  onMouseLeave={() => setActiveStop(null)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-serif font-bold shrink-0 ${
                          stop.current
                            ? ""
                            : "bg-[#5C4A3A]/10 border-[#8B6F47]/30 text-[#5C4A3A]"
                        }`}
                        style={
                          stop.current
                            ? {
                                background: "rgba(26,122,109,0.06)",
                                borderColor: `${ACTIVE_COLOR}66`,
                                color: ACTIVE_COLOR
                              }
                            : undefined
                        }
                      >
                        {stop.company[0]}
                      </div>
                      <h4 className="font-serif font-bold text-base text-[#3A2A1A]">
                        {stop.company}
                        {stop.current && (
                          <span
                            className="text-[9px] font-normal italic ml-1.5"
                            style={{ color: ACTIVE_COLOR }}
                          >
                            current
                          </span>
                        )}
                      </h4>
                    </div>
                    <span className="text-[8px] font-bold bg-[#8B6F47]/10 text-[#8B6F47] px-2 py-0.5 rounded-full">
                      Lv. {stop.level}
                    </span>
                  </div>
                  <p className="text-[#3A2A1A] text-sm font-semibold ml-8">{stop.role}</p>
                  <p className="text-[#8B6F47] text-xs ml-8 mb-1.5">{stop.period}</p>
                  <p className="text-[#3A2A1A]/80 text-sm leading-relaxed ml-8">{stop.description}</p>
                  {stop.tech && stop.tech.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2 ml-8">
                      {stop.tech.map(t => (
                        <span
                          key={t}
                          className="px-2 py-0.5 bg-[#F4E3C3] border border-[#D4B896] rounded-full text-[11px] font-medium text-[#3A2A1A]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* Mobile Drawer/Modal (Framer Motion Drawer) */}
      <AnimatePresence>
        {activeStop !== null && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              className="fixed inset-0 bg-black/25 z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveStop(null)}
            />
            {/* Bottom Sheet Drawer */}
            <motion.div
              key="sheet"
              className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[#FFF8F0] rounded-t-2xl p-5 pb-8 shadow-[0_-8px_30px_rgba(0,0,0,0.2)] max-h-[70vh] overflow-y-auto"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
            >
              <div className="w-10 h-1 bg-[#D4B896] rounded-full mx-auto mb-4" />
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-serif font-bold text-sm ${
                      H[activeStop].current
                        ? ""
                        : "bg-[#5C4A3A] border-[#8B6F47] text-[#FFF8F0]"
                    }`}
                    style={
                      H[activeStop].current
                        ? {
                            background: ACTIVE_BG,
                            borderColor: ACTIVE_COLOR,
                            color: ACTIVE_COLOR
                          }
                        : undefined
                    }
                  >
                    {H[activeStop].company[0]}
                  </div>
                  <h4 className="font-serif font-bold text-lg text-[#3A2A1A]">
                    {H[activeStop].company}
                  </h4>
                </div>
                <span className="text-[10px] font-bold bg-[#8B6F47]/15 text-[#8B6F47] px-2.5 py-1 rounded-full">
                  Lv. {H[activeStop].level}
                </span>
              </div>
              <p className="text-[#5C4A3A] text-sm font-semibold">{H[activeStop].role}</p>
              <p className="text-[#8B6F47] text-xs mb-3">{H[activeStop].period}</p>
              <p className="text-[#5C4A3A]/80 text-sm leading-relaxed">{H[activeStop].description}</p>
              {H[activeStop].tech && H[activeStop].tech.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {H[activeStop].tech.map(t => (
                    <span
                      key={t}
                      className="px-2 py-0.5 bg-[#F4E3C3] border border-[#D4B896] rounded-full text-[11px] font-medium text-[#3A2A1A]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              {H[activeStop].url && (
                <a
                  href={H[activeStop].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#8B6F47] text-xs font-semibold hover:underline mt-3"
                >
                  Visit {H[activeStop].company} ↗
                </a>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
