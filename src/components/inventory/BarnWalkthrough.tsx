"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useScrollProgress, phase } from "./useScrollProgress";
import { formatPrice } from "@/lib/format";

type CarouselCart = {
  slug: string;
  name: string;
  year: number;
  price: number;
  condition: string;
  status: string;
  seats: number;
  powerType: string;
  images: { url: string }[];
};

/* Deterministic pseudo-random for a stable star field */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(42);
const STARS = Array.from({ length: 90 }, () => ({
  x: rand() * 1600,
  y: rand() * 480,
  r: 0.5 + rand() * 1.3,
  o: 0.25 + rand() * 0.65,
}));
const GRAVEL = Array.from({ length: 40 }, () => ({
  x: 500 + rand() * 600,
  y: 890 + rand() * 100,
  r: 0.8 + rand() * 1.4,
  o: 0.4 + rand() * 0.3,
}));

/* ============================== EXTERIOR SCENE ============================== */

function ExteriorScene({
  viewBox,
  slide,
  interior,
  doors,
}: {
  viewBox: string;
  slide: number;
  interior: number;
  doors: number;
}) {
  const blackIn = 1 - interior;
  return (
    <div className="absolute inset-0">
      <svg
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a1322" />
            <stop offset="45%" stopColor="#070c16" />
            <stop offset="100%" stopColor="#04060a" />
          </linearGradient>
          <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d8dfeb" stopOpacity="0.5" />
            <stop offset="30%" stopColor="#aebdd4" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#aebdd4" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="moon" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#f2f5fa" />
            <stop offset="80%" stopColor="#c9d2e0" />
            <stop offset="100%" stopColor="#a7b3c7" />
          </radialGradient>
          <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b0f14" />
            <stop offset="100%" stopColor="#05070a" />
          </linearGradient>
          <linearGradient id="drive" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#23201c" />
            <stop offset="100%" stopColor="#141210" />
          </linearGradient>
          <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8fa3bd" stopOpacity="0" />
            <stop offset="100%" stopColor="#8fa3bd" stopOpacity="0.07" />
          </linearGradient>
          <linearGradient id="wallWood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5c0803" />
            <stop offset="55%" stopColor="#7c0a02" />
            <stop offset="100%" stopColor="#420501" />
          </linearGradient>
          <linearGradient id="sideWallWood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a0602" />
            <stop offset="100%" stopColor="#2c0300" />
          </linearGradient>
          <pattern id="planks" width="26" height="40" patternUnits="userSpaceOnUse">
            <rect width="26" height="40" fill="transparent" />
            <rect x="0" y="0" width="1.6" height="40" fill="#000000" opacity="0.55" />
            <rect x="1.6" y="0" width="1" height="40" fill="#a1201a" opacity="0.3" />
          </pattern>
          <pattern id="battens" width="104" height="40" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="7" height="40" fill="#660802" />
            <rect x="0" y="0" width="1.4" height="40" fill="#000000" opacity="0.5" />
            <rect x="5.6" y="0" width="1.4" height="40" fill="#000000" opacity="0.5" />
            <rect x="1.6" y="0" width="1" height="40" fill="#4a3a26" opacity="0.5" />
          </pattern>
          <pattern id="nailRows" width="104" height="86" patternUnits="userSpaceOnUse">
            <circle cx="3.5" cy="12" r="1.1" fill="#0a0705" />
            <circle cx="3.5" cy="48" r="1.1" fill="#0a0705" />
            <circle cx="3.5" cy="80" r="1.1" fill="#0a0705" />
          </pattern>
          <linearGradient id="wallShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000" stopOpacity="0.55" />
            <stop offset="14%" stopColor="#000" stopOpacity="0.12" />
            <stop offset="55%" stopColor="#000" stopOpacity="0" />
            <stop offset="88%" stopColor="#000" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="moonlightWash" x1="1" y1="0" x2="0" y2="0.6">
            <stop offset="0%" stopColor="#b9c8dd" stopOpacity="0.14" />
            <stop offset="45%" stopColor="#b9c8dd" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#b9c8dd" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="roofMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2c3340" />
            <stop offset="50%" stopColor="#1d222c" />
            <stop offset="100%" stopColor="#12151c" />
          </linearGradient>
          <linearGradient id="roofSheen" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#aebdd4" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#aebdd4" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#aebdd4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="fascia" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a1e26" />
            <stop offset="100%" stopColor="#0b0d12" />
          </linearGradient>
          <linearGradient id="doorWood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#241b11" />
            <stop offset="100%" stopColor="#150e07" />
          </linearGradient>
          <linearGradient id="crimsonBrace" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9c252c" />
            <stop offset="100%" stopColor="#6d151b" />
          </linearGradient>
          <linearGradient id="ironStrap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#33373f" />
            <stop offset="100%" stopColor="#15171c" />
          </linearGradient>
          <radialGradient id="innerWarm" cx="50%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#d9a852" stopOpacity="0.5" />
            <stop offset="45%" stopColor="#8a5a24" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="innerFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a2a16" />
            <stop offset="100%" stopColor="#100905" />
          </linearGradient>
          <filter id="softBlur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="14" /></filter>
          <radialGradient id="lanternHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e8b45a" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#e8b45a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lightCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8b45a" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#e8b45a" stopOpacity="0" />
          </linearGradient>
          <pattern id="stones" width="76" height="40" patternUnits="userSpaceOnUse">
            <rect width="76" height="40" fill="#17181c" />
            <rect x="2" y="3" width="34" height="15" rx="3" fill="#232529" />
            <rect x="40" y="3" width="34" height="15" rx="3" fill="#1e2024" />
            <rect x="20" y="21" width="34" height="15" rx="3" fill="#232529" />
            <rect x="58" y="21" width="16" height="15" rx="3" fill="#1c1e22" />
            <rect x="2" y="21" width="14" height="15" rx="3" fill="#1c1e22" />
          </pattern>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#101a2c" />
            <stop offset="55%" stopColor="#070b12" />
            <stop offset="100%" stopColor="#0d1523" />
          </linearGradient>
          <radialGradient id="vignette" cx="50%" cy="46%" r="72%">
            <stop offset="0%" stopColor="#000" stopOpacity="0" />
            <stop offset="72%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.6" />
          </radialGradient>
          <clipPath id="logoCircle"><circle cx="800" cy="368" r="76" /></clipPath>
        </defs>

        {/* SKY */}
        <rect x="0" y="-800" width="1600" height="2600" fill="url(#sky)" />
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#dfe6f2" opacity={s.o} />
        ))}

        {/* Distant treeline */}
        <path d="M0 850 L0 800 Q60 780 120 796 Q170 770 230 792 Q300 768 370 790 L430 800 L430 850 Z" fill="#060a0e" />
        <path d="M1170 850 L1170 792 Q1240 772 1300 790 Q1360 766 1430 788 Q1500 770 1560 792 L1600 784 L1600 850 Z" fill="#060a0e" />

        {/* GROUND */}
        <rect x="0" y="840" width="1600" height="1000" fill="url(#ground)" />
        <polygon points="630,880 970,880 1210,1000 390,1000" fill="url(#drive)" />
        <polygon points="700,880 730,880 640,1000 590,1000" fill="#0c0a08" opacity="0.7" />
        <polygon points="870,880 900,880 1010,1000 960,1000" fill="#0c0a08" opacity="0.7" />
        <polygon points="630,880 970,880 995,892 605,892" fill="#2e2a24" opacity="0.5" />
        {GRAVEL.map((g, i) => (
          <circle key={`g${i}`} cx={g.x} cy={g.y} r={g.r} fill="#3a352c" opacity={g.o} />
        ))}

        {/* BARN */}
        <g>
          <polygon points="800,238 1176,436 1218,402 862,212" fill="url(#roofMetal)" />
          <polygon points="800,238 1176,436 1218,402 862,212" fill="url(#roofSheen)" />
          {[0.15, 0.35, 0.55, 0.75, 0.92].map((t) => (
            <line
              key={t}
              x1={800 + (1176 - 800) * t}
              y1={238 + (436 - 238) * t}
              x2={862 + (1218 - 862) * t}
              y2={212 + (402 - 212) * t}
              stroke="#0a0c10"
              strokeWidth="2.5"
              opacity="0.7"
            />
          ))}
          <line x1="800" y1="238" x2="862" y2="212" stroke="#39424f" strokeWidth="5" strokeLinecap="round" />
          <line x1="800" y1="238" x2="862" y2="212" stroke="#8fa0b8" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />

          <polygon points="1150,436 1218,402 1218,856 1150,884" fill="url(#sideWallWood)" />
          {[0.25, 0.5, 0.75].map((t) => (
            <line
              key={`sw${t}`}
              x1={1150 + 68 * t}
              y1={436 - 34 * t}
              x2={1150 + 68 * t}
              y2={884 - 28 * t}
              stroke="#000"
              strokeWidth="1.6"
              opacity="0.5"
            />
          ))}

          {/* Cupola + weathervane — seated astride the roof ridge (ridge at x826 ≈ y227) */}
          <g>
            {/* Flashing base overlapping the roof surface so it reads as connected */}
            <polygon points="800,232 852,210 852,232 800,254" fill="#161c24" />
            <polygon points="800,232 826,221 852,232 826,243" fill="#1a2029" />
            <rect x="810" y="184" width="36" height="40" fill="#1d1610" />
            {[194, 202, 210].map((y) => (
              <line key={y} x1="814" y1={y} x2="842" y2={y} stroke="#05070a" strokeWidth="3" />
            ))}
            <rect x="810" y="184" width="36" height="40" fill="#000" opacity="0.25" />
            <polygon points="803,184 828,158 853,184" fill="#232a35" />
            <line x1="828" y1="158" x2="828" y2="184" stroke="#39424f" strokeWidth="1.2" opacity="0.5" />
            <line x1="828" y1="158" x2="828" y2="132" stroke="#0a0c10" strokeWidth="2.5" />
            <line x1="812" y1="140" x2="844" y2="140" stroke="#0a0c10" strokeWidth="2" />
            <polygon points="844,140 834,135 834,145" fill="#0a0c10" />
            <polygon points="812,140 820,136 820,144" fill="#0a0c10" />
            <circle cx="828" cy="140" r="2.5" fill="#0a0c10" />
          </g>

          {/* Front wall */}
          <path d="M450 436 L800 238 L1150 436 L1150 884 L450 884 Z" fill="url(#wallWood)" />
          <path d="M450 436 L800 238 L1150 436 L1150 884 L450 884 Z" fill="url(#planks)" />
          <path d="M450 436 L800 238 L1150 436 L1150 884 L450 884 Z" fill="url(#battens)" />
          <path d="M450 436 L800 238 L1150 436 L1150 884 L450 884 Z" fill="url(#nailRows)" />
          <path d="M520 500 q6 120 -4 240" stroke="#0a0705" strokeWidth="10" opacity="0.18" fill="none" />
          <path d="M1060 480 q-8 140 2 260" stroke="#0a0705" strokeWidth="12" opacity="0.16" fill="none" />
          <ellipse cx="560" cy="620" rx="4" ry="6" fill="#120c07" opacity="0.8" />
          <ellipse cx="1050" cy="700" rx="3.5" ry="5.5" fill="#120c07" opacity="0.8" />
          <path d="M450 436 L800 238 L1150 436 L1150 884 L450 884 Z" fill="url(#wallShade)" />
          <path d="M450 436 L800 238 L1150 436 L1150 884 L450 884 Z" fill="url(#moonlightWash)" />

          {/* Fascia */}
          <polygon points="442,442 800,240 806,246 452,448" fill="url(#fascia)" />
          <polygon points="1158,442 800,240 794,246 1148,448" fill="url(#fascia)" />
          <line x1="442" y1="442" x2="800" y2="240" stroke="#465260" strokeWidth="1.2" opacity="0.4" />

          {/* Stone foundation */}
          <rect x="444" y="850" width="712" height="40" fill="url(#stones)" />
          <rect x="444" y="850" width="712" height="6" fill="#05070a" opacity="0.7" />
          <rect x="444" y="884" width="712" height="6" fill="#000" opacity="0.6" />

          {/* Barn Carts Customs sign — circular logo mounted on the gable */}
          <circle cx="800" cy="368" r="80" fill="#05070a" opacity="0.55" />
          <image
            href="/logo.jpg"
            x="724"
            y="292"
            width="152"
            height="152"
            clipPath="url(#logoCircle)"
            preserveAspectRatio="xMidYMid slice"
          />
          <circle cx="800" cy="368" r="76" fill="none" stroke="#0a0c10" strokeWidth="5" />
          <circle cx="800" cy="368" r="76" fill="none" stroke="#4a5058" strokeWidth="1.2" opacity="0.4" />
          {/* night shading so the sign sits in the same light as the wall */}
          <circle cx="800" cy="368" r="76" fill="#0b1220" opacity="0.35" />

          {/* Windows */}
          {[{ x: 505 }, { x: 1020 }].map(({ x }, wi) => (
            <g key={wi}>
              <rect x={x - 6} y="618" width="92" height="104" fill="#100b06" stroke="#3a2c1c" strokeWidth="4" />
              <rect x={x} y="624" width="80" height="92" fill="url(#glass)" />
              <line x1={x + 40} y1="624" x2={x + 40} y2="716" stroke="#241b11" strokeWidth="5" />
              <line x1={x} y1="670" x2={x + 80} y2="670" stroke="#241b11" strokeWidth="5" />
              <polygon points={`${x + 8},630 ${x + 30},630 ${x + 12},664 ${x + 4},664`} fill="#8fa3bd" opacity="0.12" />
              <rect x={x - 8} y="716" width="96" height="7" fill="#241b11" />
            </g>
          ))}


          {/* Interior void — a deep room in one-point perspective:
              back wall, receding side walls, ceiling, and a floor that runs into the dark */}
          <rect x="620" y="560" width="360" height="324" fill="#000" />
          <g opacity={1 - blackIn * 0.85}>
            {/* ===== One-point perspective room — VP at (800, 720), deep + wide.
                Front plane extends past the doorway (x460-1140); the barn wall
                occludes the overflow, so it reads as a wide room seen through
                the doors. Back wall at 72% depth. ===== */}

            {/* Back wall — horizontal planks */}
            <rect x="704.8" y="675.2" width="190.4" height="90.7" fill="#151009" />
            {[690.3, 705.4, 720.6, 735.7, 750.8].map((y) => (
              <line key={`bw${y}`} x1="704.8" y1={y} x2="895.2" y2={y} stroke="#000" strokeWidth="1.2" opacity="0.5" />
            ))}
            <rect x="704.8" y="675.2" width="190.4" height="90.7" fill="url(#innerWarm)" opacity={interior * 0.7} />
            <rect x="704.8" y="675.2" width="20" height="90.7" fill="#000" opacity="0.45" />
            <rect x="875.2" y="675.2" width="20" height="90.7" fill="#000" opacity="0.45" />
            {/* Small window high on the back wall, faint moonlight */}
            <rect x="780" y="683.2" width="40" height="30" fill="#0a1018" stroke="#241b11" strokeWidth="3" />
            <line x1="800" y1="683.2" x2="800" y2="713.2" stroke="#241b11" strokeWidth="2" />
            <line x1="780" y1="698.2" x2="820" y2="698.2" stroke="#241b11" strokeWidth="2" />
            <rect x="782" y="685.2" width="36" height="26" fill="#8fa3bd" opacity="0.07" />

            {/* Ceiling — shares its back edge with the back wall top */}
            <polygon points="460,560 1140,560 895.2,675.2 704.8,675.2" fill="#0a0705" />
            {[560, 680, 920, 1040].map((x) => {
              const backX = x + (800 - x) * 0.72;
              return (
                <line key={`ce${x}`} x1={x} y1="560" x2={backX} y2="675.2" stroke="#000" strokeWidth="2" opacity="0.6" />
              );
            })}

            {/* Left wall — horizontal planks receding to the back edge */}
            <polygon points="460,560 704.8,675.2 704.8,765.9 460,884" fill="#120d07" />
            {[0.2, 0.4, 0.6, 0.8].map((t) => (
              <line
                key={`lw${t}`}
                x1="460"
                y1={560 + 324 * t}
                x2="704.8"
                y2={675.2 + 90.7 * t}
                stroke="#000"
                strokeWidth="1.4"
                opacity="0.35"
              />
            ))}
            <polygon points="460,560 704.8,675.2 704.8,765.9 460,884" fill="url(#innerWarm)" opacity={interior * 0.22} />

            {/* Right wall */}
            <polygon points="1140,560 895.2,675.2 895.2,765.9 1140,884" fill="#120d07" />
            {[0.2, 0.4, 0.6, 0.8].map((t) => (
              <line
                key={`rw${t}`}
                x1="1140"
                y1={560 + 324 * t}
                x2="895.2"
                y2={675.2 + 90.7 * t}
                stroke="#000"
                strokeWidth="1.4"
                opacity="0.35"
              />
            ))}
            <polygon points="1140,560 895.2,675.2 895.2,765.9 1140,884" fill="url(#innerWarm)" opacity={interior * 0.22} />

            {/* Floor — front edge at the door sill, back edge exactly at the wall base */}
            <polygon points="460,884 1140,884 895.2,765.9 704.8,765.9" fill="url(#innerFloor)" opacity={0.4 + interior * 0.6} />
            {/* Per-board wood tones */}
            {[460, 545, 630, 715, 800, 885, 970, 1055, 1140].slice(0, -1).map((x, i) => {
              const x2 = [460, 545, 630, 715, 800, 885, 970, 1055, 1140][i + 1];
              const bx1 = 800 + (x - 800) * 0.28;
              const bx2 = 800 + (x2 - 800) * 0.28;
              return (
                <polygon
                  key={`bt${x}`}
                  points={`${bx1},765.9 ${bx2},765.9 ${x2},884 ${x},884`}
                  fill={i % 2 === 0 ? "#000" : "#3d2f20"}
                  opacity={i % 2 === 0 ? 0.14 : 0.08}
                />
              );
            })}
            {/* Board seams converging to the VP — stay inside the floor plane */}
            {[460, 545, 630, 715, 800, 885, 970, 1055, 1140].map((x) => {
              const backX = 800 + (x - 800) * 0.28;
              return (
                <line
                  key={`fs${x}`}
                  x1={backX}
                  y1="765.9"
                  x2={x}
                  y2="884"
                  stroke="#000"
                  strokeWidth="1.4"
                  opacity="0.3"
                />
              );
            })}
            {/* Sparse staggered end joints on individual boards */}
            {[
              { x: 700, y: 842 },
              { x: 780, y: 862 },
              { x: 862, y: 830 },
              { x: 912, y: 866 },
            ].map((j, i) => (
              <line
                key={`fj${i}`}
                x1={j.x - 20}
                y1={j.y}
                x2={j.x + 20}
                y2={j.y}
                stroke="#000"
                strokeWidth="1.3"
                opacity="0.3"
              />
            ))}
            {/* Floor shading + warm wash */}
            <polygon points="460,884 1140,884 895.2,765.9 704.8,765.9" fill="#000" opacity="0.2" />
            <polygon points="460,884 1140,884 895.2,765.9 704.8,765.9" fill="url(#innerWarm)" opacity={interior * 0.55} />

            {/* Support posts rising at the back corners */}
            <rect x="697.8" y="675.2" width="9" height="90.7" fill="#0d0906" />
            <rect x="893.2" y="675.2" width="9" height="90.7" fill="#0d0906" />

            {/* Hanging lamp + soft light cone */}
            <polygon points="800,614 730,884 870,884" fill="#e8b45a" opacity={interior * 0.1} filter="url(#softBlur)" />
            <line x1="800" y1="560" x2="800" y2="608" stroke="#000" strokeWidth="3" />
            <circle cx="800" cy="614" r="8" fill="#e8b45a" opacity={interior * 0.9} />
            <circle cx="800" cy="614" r="26" fill="url(#lanternHalo)" opacity={interior} />

            {/* Overall warm wash */}
            <rect x="620" y="560" width="360" height="324" fill="url(#innerWarm)" opacity={interior * 0.5} />
          </g>
          <rect x="620" y="560" width="360" height="324" fill="#04060a" opacity={Math.min(1, blackIn * 0.97)} />

          {/* Timber frame around opening */}
          <rect x="612" y="552" width="14" height="336" fill="#1a130c" />
          <rect x="974" y="552" width="14" height="336" fill="#1a130c" />
          <rect x="608" y="544" width="384" height="16" fill="#1a130c" />
          <rect x="612" y="552" width="3" height="336" fill="#3d2f20" opacity="0.5" />

          {/* Sliding rail */}
          <rect x="458" y="528" width="684" height="9" fill="url(#ironStrap)" rx="2" />
          <line x1="458" y1="530" x2="1142" y2="530" stroke="#4a5058" strokeWidth="1" opacity="0.6" />
          {[540, 700, 900, 1060].map((x) => (
            <circle key={`rb${x}`} cx={x} cy={532} r="2.2" fill="#05070a" opacity="0.8" />
          ))}

          {/* LEFT DOOR */}
          <g style={{ transform: `translateX(${-slide}px)` }} className="will-change-transform">
            <rect x="622" y="560" width="182" height="322" fill="url(#doorWood)" />
            <rect x="622" y="560" width="182" height="322" fill="url(#planks)" />
            <rect x="622" y="560" width="182" height="14" fill="#1c1409" />
            <rect x="622" y="868" width="182" height="14" fill="#1c1409" />
            <rect x="622" y="560" width="12" height="322" fill="#1c1409" />
            <rect x="792" y="560" width="12" height="322" fill="#1c1409" />
            <line x1="634" y1="574" x2="792" y2="868" stroke="url(#crimsonBrace)" strokeWidth="16" />
            <line x1="792" y1="574" x2="634" y2="868" stroke="url(#crimsonBrace)" strokeWidth="16" />
            <line x1="634" y1="570" x2="792" y2="864" stroke="#c0454e" strokeWidth="2" opacity="0.5" />
            {[600, 690, 780].map((y) => (
              <g key={y}>
                <rect x="622" y={y} width="52" height="10" fill="url(#ironStrap)" rx="2" />
                <circle cx="628" cy={y + 5} r="2.2" fill="#05070a" />
                <circle cx="666" cy={y + 5} r="2.2" fill="#05070a" />
              </g>
            ))}
            <rect x="650" y="534" width="9" height="30" fill="url(#ironStrap)" />
            <rect x="756" y="534" width="9" height="30" fill="url(#ironStrap)" />
            <circle cx="654" cy="533" r="6" fill="#0c0e13" stroke="#33373f" strokeWidth="2" />
            <circle cx="760" cy="533" r="6" fill="#0c0e13" stroke="#33373f" strokeWidth="2" />
            <rect x="770" y="700" width="7" height="34" rx="3.5" fill="url(#ironStrap)" />
            <rect x="622" y="560" width="182" height="322" fill="url(#wallShade)" opacity="0.65" />
            <rect x="796" y="560" width="10" height="322" fill="#000" opacity="0.45" />
          </g>

          {/* RIGHT DOOR */}
          <g style={{ transform: `translateX(${slide}px)` }} className="will-change-transform">
            <rect x="796" y="560" width="182" height="322" fill="url(#doorWood)" />
            <rect x="796" y="560" width="182" height="322" fill="url(#planks)" />
            <rect x="796" y="560" width="182" height="14" fill="#1c1409" />
            <rect x="796" y="868" width="182" height="14" fill="#1c1409" />
            <rect x="796" y="560" width="12" height="322" fill="#1c1409" />
            <rect x="966" y="560" width="12" height="322" fill="#1c1409" />
            <line x1="808" y1="574" x2="966" y2="868" stroke="url(#crimsonBrace)" strokeWidth="16" />
            <line x1="966" y1="574" x2="808" y2="868" stroke="url(#crimsonBrace)" strokeWidth="16" />
            <line x1="808" y1="570" x2="966" y2="864" stroke="#c0454e" strokeWidth="2" opacity="0.5" />
            {[600, 690, 780].map((y) => (
              <g key={y}>
                <rect x="926" y={y} width="52" height="10" fill="url(#ironStrap)" rx="2" />
                <circle cx="934" cy={y + 5} r="2.2" fill="#05070a" />
                <circle cx="972" cy={y + 5} r="2.2" fill="#05070a" />
              </g>
            ))}
            <rect x="836" y="534" width="9" height="30" fill="url(#ironStrap)" />
            <rect x="942" y="534" width="9" height="30" fill="url(#ironStrap)" />
            <circle cx="840" cy="533" r="6" fill="#0c0e13" stroke="#33373f" strokeWidth="2" />
            <circle cx="946" cy="533" r="6" fill="#0c0e13" stroke="#33373f" strokeWidth="2" />
            <rect x="818" y="700" width="7" height="34" rx="3.5" fill="url(#ironStrap)" />
            <rect x="796" y="560" width="182" height="322" fill="url(#wallShade)" opacity="0.65" />
            <rect x="796" y="560" width="10" height="322" fill="#000" opacity="0.45" />
          </g>

          {/* Gooseneck lantern — centered over the doorway at x800 */}
          <polygon points="800,484 690,700 910,700" fill="url(#lightCone)" opacity={1 - doors * 0.7} />
          <rect x="793" y="466" width="14" height="12" fill="url(#ironStrap)" rx="2" />
          <path d="M800 478 L800 460" stroke="#1a1d23" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M784 460 L816 460 L824 478 L776 478 Z" fill="#14171d" />
          <line x1="784" y1="460" x2="816" y2="460" stroke="#4a5058" strokeWidth="1.2" opacity="0.5" />
          <ellipse cx="800" cy="478" rx="24" ry="5" fill="#0a0c10" />
          <ellipse cx="800" cy="482" rx="7" ry="4" fill="#e8b45a" />
          <circle cx="800" cy="482" r="42" fill="url(#lanternHalo)" />

          <ellipse cx="800" cy="892" rx="420" ry="26" fill="#000" opacity="0.5" />
        </g>

        {/* The owners — standing in the yard left of the barn (preview) */}
        <g>
          <ellipse cx="435" cy="898" rx="115" ry="14" fill="#000" opacity="0.55" />
          <image
            href="/family.png"
            x="330"
            y="615"
            width="210"
            height="280"
            preserveAspectRatio="xMidYMax meet"
            style={{ filter: "brightness(0.72) saturate(0.9)" }}
          />
        </g>

        {/* Fog + vignette */}
        <rect x="0" y="820" width="1600" height="900" fill="url(#fog)" />
        <ellipse cx="300" cy="900" rx="380" ry="46" fill="#8fa3bd" opacity="0.04" />
        <ellipse cx="1300" cy="910" rx="420" ry="50" fill="#8fa3bd" opacity="0.04" />
        <rect x="0" y="-800" width="1600" height="2600" fill="url(#vignette)" />
      </svg>
    </div>
  );
}

/* ============================== PAD CAROUSEL ============================== */

/* Scene geometry passed to each cart: where the barn-floor anchor point
   (svg coords 800, 838) lands on screen, plus the relative zoom scale. */
type PadGeo = { x: number; y: number; rel: number; vw: number };

/* The cart visual — anchored INSIDE the barn scene. It scales with the zoom,
   is clipped by the doorway opening, and is occluded while the doors are shut. */
function PadVisual({
  cart,
  offset,
  reveal,
  doorsOcc,
  geo,
}: {
  cart: CarouselCart;
  offset: number;
  reveal: number;
  doorsOcc: number;
  geo: PadGeo;
}) {
  const img = cart.images[0]?.url;
  const abs = Math.abs(offset);
  const opacity = Math.max(0, 1 - abs * 1.15) * doorsOcc;
  const brightness = 0.07 + reveal * 0.93;
  const slideX = offset * 1.15 * geo.vw * geo.rel;

  return (
    <div
      className="absolute"
      style={{
        left: geo.x + slideX,
        top: geo.y,
        transform: "translate(-50%, -100%)",
        opacity,
        pointerEvents: "none",
        zIndex: 10 - Math.round(abs),
      }}
    >
      <div
        style={{
          transform: `scale(${geo.rel * (1 - Math.min(abs, 1) * 0.1)})`,
          transformOrigin: "bottom center",
          filter: `brightness(${brightness})`,
        }}
        className="flex flex-col items-center"
      >
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={img}
            alt={cart.name}
            className="h-[56vh] w-auto max-w-none object-contain md:h-[70vh]"
            style={{ filter: "drop-shadow(0 34px 28px rgba(0,0,0,0.65))" }}
          />
        ) : (
          <div className="flex h-[40vh] items-center justify-center text-sm text-muted">
            Photo coming soon
          </div>
        )}
        {/* Grounding shadow on the planks */}
        <div className="-mt-[1.5vh] h-[4.5vh] w-[30rem] max-w-[80vw] rounded-[50%] bg-black/70 blur-xl" />
      </div>
    </div>
  );
}

/* The info plaque — screen-space UI at the top, brightens with the lamp. */
function PadPlaque({
  cart,
  offset,
  reveal,
  doorsOcc,
}: {
  cart: CarouselCart;
  offset: number;
  reveal: number;
  doorsOcc: number;
}) {
  const abs = Math.abs(offset);
  // Gated by the lamp reveal, not just the doors — the plaque doesn't exist
  // visually until the light inside the barn is actually coming on.
  const lampGate = Math.min(1, reveal * 2.5);
  const opacity = Math.max(0, 1 - abs * 1.15) * doorsOcc * lampGate;
  const brightness = 0.07 + reveal * 0.93;

  return (
    <div
      className="absolute inset-x-0 top-[7vh] flex justify-center px-6"
      style={{
        transform: `translateX(${offset * 115}%)`,
        opacity,
        filter: `brightness(${brightness})`,
        pointerEvents: abs < 0.5 && reveal > 0.8 ? "auto" : "none",
        zIndex: 20 - Math.round(abs),
      }}
    >
      <Link href={`/inventory/${cart.slug}`} className="group block">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border border-slate-line/70 bg-ink/80 px-8 py-4 backdrop-blur-md">
          <div className="text-center sm:text-left">
            <p className="text-[0.6rem] uppercase tracking-[0.28em] text-muted">
              {cart.year} · {cart.powerType} · {cart.seats} Seats · {cart.condition}
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold leading-snug text-cream transition-colors group-hover:text-red-bright">
              {cart.name}
            </h3>
          </div>
          <div className="hidden h-10 w-px bg-slate-line sm:block" />
          <div className="flex items-center gap-5">
            <span className="font-display text-2xl font-bold text-cream">
              {formatPrice(cart.price)}
            </span>
            {cart.status !== "Available" && (
              <span className="bg-red px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-cream">
                {cart.status}
              </span>
            )}
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-red-bright opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              View →
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

/* ============================== MAIN SEQUENCE ============================== */

export default function BarnWalkthrough({ carts }: { carts: CarouselCart[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const p = useScrollProgress(sectionRef);
  const n = carts.length;
  const [size, setSize] = useState({ w: 1600, h: 900 });

  useEffect(() => {
    const measure = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  /* ---------- One continuous timeline ----------
     0.00–0.10  intro copy fades out
     0.00–0.42  camera pushes toward the doors and settles on the doorway view
     0.13–0.26  doors slide open
     0.18–0.34  the lamp inside brightens, revealing the barn floor
     0.42       FREEZE — the doorway view is now the permanent backdrop
     0.44–0.52  cart #1 appears on the barn floor under the light
     0.54–0.92  carts rotate across the pad, one scroll-step each
     0.93–1.00  outro fade
  */
  const zoom = phase(p, 0, 0.42);
  const ze = zoom * zoom * (3 - 2 * zoom);
  // Starting frame: desktop uses the full 1600x1000 scene. On portrait screens
  // the cover-fit would crop the sides away entirely, so start in a tall frame
  // matched to the screen aspect — wide enough to include the owners at x259
  // through the barn edge at x1150, ground line sitting low in frame.
  const aspect = size.w / size.h;
  let sx0 = 0, sy0 = 0, sw0 = 1600, sh0 = 1000;
  if (aspect < 1) {
    sw0 = 1050;
    sh0 = sw0 / aspect;
    sx0 = 800 - sw0 / 2;
    sy0 = 900 - 0.8 * sh0;
  }
  const vbX = sx0 + (540 - sx0) * ze;
  const vbY = sy0 + (537 - sy0) * ze;
  const vbW = sw0 + (520 - sw0) * ze;
  const vbH = sh0 + (325 - sh0) * ze;
  const viewBox = `${vbX} ${vbY} ${vbW} ${vbH}`;

  const doors = phase(p, 0.13, 0.26);
  const slide = doors * 200;

  /* Map SVG scene coordinates into screen space (matches preserveAspectRatio slice),
     so the carts can sit at real positions on the barn floor. */
  const sf = Math.max(size.w / vbW, size.h / vbH);
  const offX = (size.w - vbW * sf) / 2;
  const offY = (size.h - vbH * sf) / 2;
  const sfFrozen = Math.max(size.w / 520, size.h / 325);
  const geo: PadGeo = {
    x: offX + (800 - vbX) * sf,
    y: offY + ((aspect < 1 ? 850 : 856) - vbY) * sf,
    rel: sf / sfFrozen,
    vw: size.w,
  };
  // Doorway opening rect in screen space — carts are clipped to it
  const dx1 = offX + (618 - vbX) * sf;
  const dy1 = offY + (556 - vbY) * sf;
  const dx2 = offX + (982 - vbX) * sf;
  const dy2 = offY + (886 - vbY) * sf;
  const doorClip = `inset(${dy1}px ${size.w - dx2}px ${size.h - dy2}px ${dx1}px)`;
  // Closed doors occlude the interior; visibility scales with how far they've slid
  const doorsOcc = Math.pow(doors, 1.5);
  const doorwayGlow = phase(p, 0.18, 0.44);
  const reveal = phase(p, 0.36, 0.5);
  const rotate = phase(p, 0.58, 0.92);
  const outro = phase(p, 0.93, 1);
  const introOpacity = Math.max(0, 1 - phase(p, 0, 0.08) * 1.4);

  // Carousel float: 0 = cart #1 centered, n-1 = last cart centered
  const f = n > 1 ? rotate * (n - 1) : 0;
  const currentIndex = Math.min(n - 1, Math.max(0, Math.round(f)));

  // Magnetic snap: when scrolling settles inside the carousel zone, glide
  // to the nearest cart position so each cart clicks into place.
  useEffect(() => {
    if (n <= 1) return;
    let settle: ReturnType<typeof setTimeout>;
    let animating = false;
    const onScroll = () => {
      if (animating) return;
      clearTimeout(settle);
      settle = setTimeout(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const sectionTop = window.scrollY + rect.top;
        const scrollable = el.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;
        const pNow = Math.min(1, Math.max(0, (window.scrollY - sectionTop) / scrollable));
        if (pNow < 0.56 || pNow > 0.93) return;
        const fNow = ((pNow - 0.58) / 0.34) * (n - 1);
        const nearest = Math.min(n - 1, Math.max(0, Math.round(fNow)));
        const targetP = 0.58 + (nearest / (n - 1)) * 0.34;
        if (Math.abs(targetP - pNow) < 0.004) return;
        animating = true;
        window.scrollTo({ top: sectionTop + targetP * scrollable, behavior: "smooth" });
        setTimeout(() => { animating = false; }, 900);
      }, 140);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(settle);
    };
  }, [n]);

  // Clicking the barn doors: smoothly scroll into the barn — lands inside
  // with the lamp on and the first cart revealed.
  const enterBarn = () => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: sectionTop + 0.55 * scrollable, behavior: "smooth" });
  };

  // Arrow navigation: scroll the page to the step for a given cart index
  const goTo = (index: number) => {
    const el = sectionRef.current;
    if (!el || n <= 1) return;
    const clamped = Math.min(n - 1, Math.max(0, index));
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetP = 0.58 + (clamped / (n - 1)) * 0.34;
    window.scrollTo({ top: sectionTop + targetP * scrollable, behavior: "smooth" });
  };

  return (
    <>
      {/* ============ Desktop: one continuous pinned sequence ============ */}
      <section ref={sectionRef} className="relative h-[480vh] md:h-[680vh]">
        <div className="sticky top-0 h-screen overflow-hidden bg-black">
          {/* The barn — zooms in, doors open, lamp brightens, then freezes
              as the permanent backdrop for the carousel */}
          <ExteriorScene viewBox={viewBox} slide={slide} interior={doorwayGlow} doors={doors} />

          {/* Invisible click zone over the doors — tracks the doorway as the
              camera zooms; clicking scrolls you inside. Active until you're in. */}
          <button
            onClick={enterBarn}
            aria-label="Enter the barn"
            className="absolute cursor-pointer"
            style={{
              left: dx1,
              top: dy1,
              width: dx2 - dx1,
              height: dy2 - dy1,
              pointerEvents: p < 0.45 ? "auto" : "none",
              zIndex: 30,
              background: "transparent",
              border: "none",
            }}
          />

          {/* The display pad: cart visuals live inside the barn, clipped to the
              doorway opening; plaques float as screen-space UI */}
          <div className="absolute inset-0" style={{ clipPath: doorClip }}>
            {carts.map((cart, i) => (
              <PadVisual
                key={cart.slug}
                cart={cart}
                offset={i - f}
                reveal={reveal}
                doorsOcc={doorsOcc}
                geo={geo}
              />
            ))}
          </div>
          {/* Clickable overlay for the centered cart image */}
          <div className="absolute inset-0" style={{ clipPath: doorClip }}>
            {carts.map((cart, i) =>
              Math.abs(i - f) < 0.5 && reveal > 0.8 ? (
                <Link
                  key={cart.slug}
                  href={`/inventory/${cart.slug}`}
                  className="absolute block"
                  style={{
                    left: geo.x + (i - f) * 1.15 * geo.vw * geo.rel,
                    top: geo.y,
                    transform: "translate(-50%, -100%)",
                    width: "34rem",
                    maxWidth: "80vw",
                    height: "72vh",
                  }}
                  aria-label={cart.name}
                />
              ) : null
            )}
          </div>
          <div className="absolute inset-0 pointer-events-none">
            {carts.map((cart, i) => (
              <PadPlaque
                key={cart.slug}
                cart={cart}
                offset={i - f}
                reveal={reveal}
                doorsOcc={doorsOcc}
              />
            ))}
          </div>

          {/* Carousel controls — arrows, dots, counter */}
          <div
            className="absolute inset-x-0 bottom-8 flex items-center justify-center gap-6"
            style={{
              opacity: reveal * (1 - outro),
              pointerEvents: reveal > 0.9 && outro < 0.5 ? "auto" : "none",
            }}
          >
            {n > 1 && (
              <button
                onClick={() => goTo(currentIndex - 1)}
                disabled={currentIndex === 0}
                aria-label="Previous cart"
                className="flex h-11 w-11 items-center justify-center border border-slate-line text-cream transition-colors hover:border-red hover:text-red-bright disabled:opacity-30 disabled:hover:border-slate-line disabled:hover:text-cream"
              >
                ←
              </button>
            )}
            <div className="flex items-center gap-3">
              {carts.map((c, i) => (
                <button
                  key={c.slug}
                  onClick={() => goTo(i)}
                  aria-label={`Cart ${i + 1}`}
                  className={`h-1.5 transition-all duration-300 ${
                    i === currentIndex ? "w-8 bg-red" : "w-3 bg-slate-line hover:bg-muted"
                  }`}
                />
              ))}
            </div>
            <span className="font-display text-sm tracking-[0.2em] text-muted">
              {String(currentIndex + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            {n > 1 && (
              <button
                onClick={() => goTo(currentIndex + 1)}
                disabled={currentIndex === n - 1}
                aria-label="Next cart"
                className="flex h-11 w-11 items-center justify-center border border-slate-line text-cream transition-colors hover:border-red hover:text-red-bright disabled:opacity-30 disabled:hover:border-slate-line disabled:hover:text-cream"
              >
                →
              </button>
            )}
          </div>

          {/* Outro */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center bg-black px-6 text-center"
            style={{ opacity: outro, pointerEvents: outro > 0.5 ? "auto" : "none" }}
          >
            <p className="eyebrow">The Full Lineup</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight text-cream md:text-5xl">
              That&apos;s the short list.
            </h2>
            <p className="mt-4 max-w-md text-muted">
              The full inventory is just below — filter by condition, power, and price.
            </p>
            <a href="#full-inventory" className="btn-primary mt-9">
              Browse Full Inventory
            </a>
          </div>

          {/* Progress hairline */}
          <div className="absolute inset-x-0 bottom-0 h-px bg-slate-line/60">
            <div className="h-full bg-red" style={{ width: `${p * 100}%` }} />
          </div>
        </div>
      </section>

    </>
  );
}

