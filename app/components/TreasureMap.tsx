"use client";

import { useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

interface Stop {
  id: string;
  company: string;
  role: string;
  period: string;
  level: number;
  initial: string;
  skills: string[];
  details: string;
}

interface TreasureMapProps {
  stops: Stop[];
}

const SVG_WIDTH = 500;
const SVG_HEIGHT = 700;

export function TreasureMap({ stops }: TreasureMapProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  const [shipPos, setShipPos] = useState({ x: 250, y: 50, angle: 90 });
  const [activeStop, setActiveStop] = useState<string | null>(null);

  // Monitor scroll progress of the entire experience section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const path = pathRef.current;
    if (!path) return;
    try {
      const totalLength = path.getTotalLength();
      // Clamp scroll progress to 0-1
      const progress = Math.min(Math.max(latest, 0), 1);
      
      const point = path.getPointAtLength(progress * totalLength);
      // Look slightly ahead to calculate ship heading angle
      const aheadOffset = Math.min(progress + 0.005, 1);
      const aheadPoint = path.getPointAtLength(aheadOffset * totalLength);
      
      const angleRad = Math.atan2(aheadPoint.y - point.y, aheadPoint.x - point.x);
      let angleDeg = angleRad * (180 / Math.PI);
      
      // Keep ship pointing forwards rather than vertical snaps
      if (aheadPoint.x === point.x && aheadPoint.y === point.y) {
        angleDeg = 90;
      }

      setShipPos({
        x: point.x,
        y: point.y,
        angle: angleDeg,
      });

      // Dynamically highlight active stop based on progress
      if (progress < 0.25) {
        setActiveStop("novi");
      } else if (progress < 0.55) {
        setActiveStop("scapia-3");
      } else if (progress < 0.8) {
        setActiveStop("scapia-2");
      } else {
        setActiveStop("scapia-1");
      }
    } catch {
      // safe fallback if DOM isn't fully ready
    }
  });

  return (
    <div
      ref={sectionRef}
      className="relative min-h-[220vh] w-full bg-gradient-to-b from-[#ebdcb9] via-[#dfcd9f] to-[#d4b896] text-[#2c1d11] font-sans overflow-visible py-24 px-6 border-t border-[#3d271d]/20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header Title */}
        <div className="flex flex-col gap-1 mb-16 text-center md:text-left">
          <span className="text-orange-800 text-xs font-bold uppercase tracking-[0.25em]">
            JOURNEY SO FAR
          </span>
          <h2 className="text-4xl md:text-5xl font-black font-serif tracking-tight text-[#2c1d11]">
            Experience Timeline
          </h2>
          <p className="text-xs md:text-sm text-[#523f2b]/80 italic mt-1">
            🗺️ A parchment map of career checkpoints. Scroll down to sail through the stops.
          </p>
        </div>

        {/* Two Column Scroll Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
          
          {/* Sticky Left Column: The Treasure Map */}
          <div className="lg:col-span-5 sticky top-28 h-[80vh] w-full border-2 border-[#523f2b]/35 bg-[#e9d9b4] rounded-3xl overflow-hidden shadow-2xl flex flex-col p-4">
            
            {/* Map Ornamentation: Compass Rose (Top-Left) */}
            <div className="absolute top-4 left-4 w-16 h-16 pointer-events-none opacity-40 select-none animate-[spin_60s_linear_infinite]">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-[#523f2b]">
                <path d="M50 0 L55 45 L100 50 L55 55 L50 100 L45 55 L0 50 L45 45 Z" />
                <path d="M50 15 L53 47 L85 50 L53 53 L50 85 L47 53 L15 50 L47 47 Z" opacity="0.6" />
                <circle cx="50" cy="50" r="4" fill="none" stroke="#523f2b" strokeWidth="2" />
              </svg>
            </div>

            {/* Map Ornamentation: Sea Waves */}
            <div className="absolute top-1/3 left-12 opacity-15 pointer-events-none text-[#523f2b] select-none text-xl">
              🌊 🌊
            </div>
            <div className="absolute bottom-1/4 right-12 opacity-15 pointer-events-none text-[#523f2b] select-none text-xl">
              🌊 🌊
            </div>

            {/* Map Ornamentation: Small Palm Trees */}
            <div className="absolute bottom-6 left-6 opacity-20 pointer-events-none select-none">
              🌴 🌴
            </div>

            {/* Winding Bezier Journey Dotted Path */}
            <div className="relative w-full h-full flex items-center justify-center">
              
              <svg
                className="w-full h-full max-h-[640px] pointer-events-none z-10"
                viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
                fill="none"
              >
                {/* Bezier curve matching coordinates of markers */}
                <path
                  id="journey-path"
                  ref={pathRef}
                  d="M 250 50 C 420 180, 80 280, 250 360 C 420 440, 80 540, 250 650"
                  stroke="#c48a47"
                  strokeWidth="3.5"
                  strokeDasharray="6 8"
                  strokeLinecap="round"
                />

                {/* Illustrated Location Checkpoint Markers */}

                {/* Stop 1: Novi */}
                <g 
                  className="cursor-pointer transition-all duration-300"
                  onClick={() => document.getElementById("card-novi")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <circle 
                    cx="250" 
                    cy="80" 
                    r="20" 
                    fill={activeStop === "novi" ? "#2d6a4f" : "#a68d60"} 
                    className="transition-colors duration-300" 
                    stroke="#523f2b" 
                    strokeWidth="2.5" 
                  />
                  <text x="250" y="85" textAnchor="middle" fill="#ebdcb9" className="text-xs font-black select-none pointer-events-none">
                    N
                  </text>
                  <rect x="200" y="105" width="100" height="18" rx="4" fill="#523f2b" opacity="0.8" />
                  <text x="250" y="117" textAnchor="middle" fill="#fcfbf7" className="text-[9px] font-bold select-none pointer-events-none">
                    Novi (Lv. 21)
                  </text>
                </g>

                {/* Stop 2: Scapia 3 */}
                <g 
                  className="cursor-pointer"
                  onClick={() => document.getElementById("card-scapia-3")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <circle 
                    cx="150" 
                    cy="250" 
                    r="20" 
                    fill={activeStop === "scapia-3" ? "#2d6a4f" : "#a68d60"} 
                    className="transition-colors duration-300" 
                    stroke="#523f2b" 
                    strokeWidth="2.5" 
                  />
                  <text x="150" y="255" textAnchor="middle" fill="#ebdcb9" className="text-xs font-black select-none pointer-events-none">
                    S
                  </text>
                  <rect x="100" y="275" width="100" height="18" rx="4" fill="#523f2b" opacity="0.8" />
                  <text x="150" y="287" textAnchor="middle" fill="#fcfbf7" className="text-[9px] font-bold select-none pointer-events-none">
                    Scapia III (Lv. 20)
                  </text>
                </g>

                {/* Stop 3: Scapia 2 */}
                <g 
                  className="cursor-pointer"
                  onClick={() => document.getElementById("card-scapia-2")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <circle 
                    cx="350" 
                    cy="450" 
                    r="20" 
                    fill={activeStop === "scapia-2" ? "#2d6a4f" : "#a68d60"} 
                    className="transition-colors duration-300" 
                    stroke="#523f2b" 
                    strokeWidth="2.5" 
                  />
                  <text x="350" y="455" textAnchor="middle" fill="#ebdcb9" className="text-xs font-black select-none pointer-events-none">
                    S
                  </text>
                  <rect x="300" y="475" width="100" height="18" rx="4" fill="#523f2b" opacity="0.8" />
                  <text x="350" y="487" textAnchor="middle" fill="#fcfbf7" className="text-[9px] font-bold select-none pointer-events-none">
                    Scapia II (Lv. 19)
                  </text>
                </g>

                {/* Stop 4: Scapia 1 */}
                <g 
                  className="cursor-pointer"
                  onClick={() => document.getElementById("card-scapia-1")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <circle 
                    cx="250" 
                    cy="620" 
                    r="20" 
                    fill={activeStop === "scapia-1" ? "#2d6a4f" : "#a68d60"} 
                    className="transition-colors duration-300" 
                    stroke="#523f2b" 
                    strokeWidth="2.5" 
                  />
                  <text x="250" y="625" textAnchor="middle" fill="#ebdcb9" className="text-xs font-black select-none pointer-events-none">
                    S
                  </text>
                  <rect x="200" y="645" width="100" height="18" rx="4" fill="#523f2b" opacity="0.8" />
                  <text x="250" y="657" textAnchor="middle" fill="#fcfbf7" className="text-[9px] font-bold select-none pointer-events-none">
                    Scapia I (Lv. 18)
                  </text>
                </g>

              </svg>

              {/* Sailing Ship overlay driven by Scroll */}
              <div
                className="absolute pointer-events-none z-30 transition-transform duration-75 ease-out"
                style={{
                  left: `${(shipPos.x / SVG_WIDTH) * 100}%`,
                  top: `${(shipPos.y / SVG_HEIGHT) * 100}%`,
                  transform: `translate(-50%, -50%) rotate(${shipPos.angle - 90}deg) scale(1.15)`,
                }}
              >
                <svg viewBox="0 0 40 40" className="w-12 h-12 drop-shadow-[0_4px_8px_rgba(44,29,17,0.35)]">
                  <ellipse cx="20" cy="27" rx="9" ry="3.2" fill="#0F2A3A" opacity="0.7" />
                  <path d="M10 23 C12 27 15 30 20 30 C25 30 28 27 30 23 Z" fill="#5C4A3A" />
                  <path d="M11 23.5 C13 26 16 27.5 20 27.5 C24 27.5 27 26 29 23.5"
                    stroke="#D4B896" strokeWidth="0.7" fill="none" opacity="0.7" />
                  <rect x="19" y="11.5" width="2" height="11.5" rx="0.7" fill="#3A2A1A" />
                  <path d="M21 13 L28 17 L21 19 Z" fill="#F5E6D0" />
                  <path d="M19 11.5 L15 11 L19 9.3 Z" fill="#C0392B" />
                </svg>
              </div>

            </div>
          </div>

          {/* Scrolling Right Column: Career Card Stack */}
          <div className="lg:col-span-7 flex flex-col gap-16 pb-48">
            {stops.map((stop) => (
              <div
                key={stop.id}
                id={`card-${stop.id}`}
                className={`bg-[#fcfbf7] border-2 transition-all duration-300 rounded-3xl p-8 flex flex-col gap-4 text-[#2c1d11] shadow-md scroll-mt-28 ${
                  activeStop === stop.id
                    ? "border-[#2d6a4f] shadow-lg translate-x-1"
                    : "border-[#523f2b]/15"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-[#523f2b] text-[#ebdcb9] flex items-center justify-center font-bold text-base shadow-sm">
                      {stop.initial}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-xl tracking-tight text-[#2c1d11]">
                        {stop.company}
                      </h3>
                      <span className="text-xs font-bold text-[#2d6a4f] tracking-wide uppercase">
                        {stop.role}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-black uppercase tracking-widest text-[#ebdcb9] bg-[#523f2b] px-3 py-1 rounded-full">
                    Lv. {stop.level}
                  </span>
                </div>

                <div className="text-[10px] font-bold text-[#523f2b]/60 flex items-center gap-1.5 uppercase">
                  <span>📅</span> {stop.period}
                </div>

                <p className="text-xs md:text-sm text-[#523f2b] leading-relaxed border-t border-[#523f2b]/10 pt-4">
                  {stop.details}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {stop.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-[#ebdcb9]/30 border border-[#523f2b]/10 px-2.5 py-1 rounded-md text-[10px] font-extrabold text-[#523f2b]/80"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
