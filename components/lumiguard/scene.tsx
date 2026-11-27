import { useId } from "react";

import { cn } from "@/lib/utils";

/**
 * One illustrated living room — staircase, doorway, light switch, corridor
 * baseboard — drawn once and reused everywhere (hero, slider, crops), so the
 * "before" and "after" share the exact same camera and geometry.
 *
 * Glow is deliberately modest: the strips are visible landmarks; they do not
 * light the room (no wall wash, only a tight halo).
 */

const DAY = {
  sky: "#BFD9E6",
  wall: "#EDE6D9",
  wallShade: "#E2D8C7",
  floor: "#B88C63",
  floorLine: "#A67C55",
  stair: "#D7C9B3",
  stairEdge: "#BFAE95",
  doorway: "#CDBFA9",
  frame: "#F6F1E8",
  plate: "#FBF8F2",
  sofa: "#3E5A4A",
  plant: "#4F7A4F",
  pot: "#B5653E",
  lamp: "#FFE7B0",
  rail: "#7A5A3E",
  strip: "#E4EBC9",
  rug: "#C9B79A",
};

// Moonlit, not pitch black: the room stays legible as a silhouette.
const NIGHT = {
  sky: "#0D1820",
  wall: "#18211D",
  wallShade: "#141C18",
  floor: "#111814",
  floorLine: "#161F1A",
  stair: "#202B25",
  stairEdge: "#2C3832",
  doorway: "#090D0B",
  frame: "#25302A",
  plate: "#2A352F",
  sofa: "#1B2520",
  plant: "#1C2721",
  pot: "#222C26",
  lamp: "#232D28",
  rail: "#2D3933",
  strip: "#B8FF65",
  rug: "#151D19",
};

// Staircase: 7 steps rising to the left.
const STEPS = Array.from({ length: 7 }, (_, i) => ({
  x: 80,
  y: 720 - (i + 1) * 60,
  w: 560 - i * 78,
  h: 60,
  noseX: 640 - (i + 1) * 78,
}));

type SceneProps = {
  night: boolean;
  marked: boolean;
  viewBox?: string;
  className?: string;
  label?: string;
  /** Slight glow decay (0–1) to show that luminosity fades over time. */
  intensity?: number;
};

export function HomeScene({
  night,
  marked,
  viewBox = "0 0 1600 900",
  className,
  label,
  intensity = 1,
}: SceneProps) {
  const uid = useId().replace(/:/g, "");
  const c = night ? NIGHT : DAY;
  const t = "lg-fill"; // CSS transition class (globals)
  const glowOn = night && marked;

  const strips = (
    <>
      {STEPS.map((s, i) => (
        <rect key={`n${i}`} x={s.noseX + 4} y={s.y} width={74} height={9} rx={2} />
      ))}
      {/* door frame */}
      <rect x={748} y={248} width={12} height={472} rx={2} />
      <rect x={960} y={248} width={12} height={472} rx={2} />
      <rect x={748} y={244} width={224} height={12} rx={2} />
      {/* switch outline */}
      <path
        d="M1024 418h60a6 6 0 0 1 6 6v84a6 6 0 0 1-6 6h-60a6 6 0 0 1-6-6v-84a6 6 0 0 1 6-6z M1030 428v76h48v-76z"
        fillRule="evenodd"
      />
      {/* corridor baseboard guide + threshold */}
      <rect x={990} y={708} width={610} height={7} rx={2} />
      <rect x={772} y={712} width={176} height={6} rx={2} />
    </>
  );

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      className={cn("block h-full w-full", className)}
      role="img"
      aria-label={label ?? (night ? "Maison pendant une coupure de courant" : "Maison éclairée")}
    >
      <defs>
        <filter id={`glow-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <linearGradient id={`win-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? "#0A141B" : "#A9D0E4"} className={t} />
          <stop offset="1" stopColor={night ? "#111F27" : "#E5F0F2"} className={t} />
        </linearGradient>
        <radialGradient id={`lamp-${uid}`} cx="0.5" cy="0" r="0.9">
          <stop offset="0" stopColor="#FFE3A3" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFE3A3" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* wall + floor */}
      <rect width="1600" height="900" style={{ fill: c.wall }} className={t} />
      <rect y="0" width="1600" height="40" style={{ fill: c.wallShade }} className={t} />
      <rect y="720" width="1600" height="180" style={{ fill: c.floor }} className={t} />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={i * 190 - 40} y={720} width={3} height={180} style={{ fill: c.floorLine }} className={t} />
      ))}
      <rect y="716" width="1600" height="6" style={{ fill: c.stairEdge }} className={t} />

      {/* window */}
      <rect x="1190" y="150" width="250" height="300" rx="6" style={{ fill: c.frame }} className={t} />
      <rect x="1204" y="164" width="222" height="272" rx="3" fill={`url(#win-${uid})`} />
      <rect x="1312" y="164" width="6" height="272" style={{ fill: c.frame }} className={t} />
      {night && <circle cx="1380" cy="220" r="14" fill="#C9D3D6" opacity="0.35" />}

      {/* rug + sofa */}
      <ellipse cx="1310" cy="790" rx="250" ry="40" style={{ fill: c.rug }} className={t} />
      <rect x="1140" y="590" width="360" height="110" rx="26" style={{ fill: c.sofa }} className={t} />
      <rect x="1120" y="620" width="400" height="90" rx="28" style={{ fill: c.sofa }} className={t} opacity="0.92" />
      <rect x="1150" y="700" width="16" height="22" style={{ fill: c.rail }} className={t} />
      <rect x="1474" y="700" width="16" height="22" style={{ fill: c.rail }} className={t} />

      {/* plant */}
      <path d="M690 720l-10-70h80l-10 70z" style={{ fill: c.pot }} className={t} />
      <path d="M720 652c-30-40-60-60-70-110 30 10 55 40 70 80 5-50 30-90 60-110-5 50-25 90-50 140z" style={{ fill: c.plant }} className={t} />

      {/* doorway to corridor */}
      <rect x="760" y="256" width="200" height="464" style={{ fill: c.doorway }} className={t} />
      <rect x="742" y="240" width="236" height="10" style={{ fill: c.frame }} className={t} />

      {/* light switch */}
      <rect x="1032" y="430" width="44" height="72" rx="5" style={{ fill: c.plate }} className={t} />
      <rect x="1046" y="448" width="16" height="30" rx="3" style={{ fill: c.stairEdge }} className={t} />

      {/* staircase */}
      {STEPS.map((s, i) => (
        <g key={i}>
          <rect x={s.x} y={s.y} width={s.w} height={s.h} style={{ fill: c.stair }} className={t} />
          <rect x={s.noseX} y={s.y} width={78} height={5} style={{ fill: c.stairEdge }} className={t} />
        </g>
      ))}
      <path d="M160 250 L 660 610" strokeWidth="8" strokeLinecap="round" style={{ stroke: c.rail }} className="lg-stroke" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 640 - (i + 1) * 78 + 36;
        const top = 250 + (x - 160) * 0.72;
        const bottom = 720 - (i + 1) * 60;
        return <rect key={i} x={x} y={top} width={5} height={bottom - top} style={{ fill: c.rail }} className={t} opacity="0.85" />;
      })}

      {/* ceiling lamp */}
      <rect x="868" y="0" width="4" height="70" style={{ fill: c.rail }} className={t} />
      <path d="M820 70h100l-18 44h-64z" style={{ fill: c.lamp }} className={t} />
      <rect x="0" y="0" width="1600" height="900" fill={`url(#lamp-${uid})`} className="lg-op" style={{ opacity: night ? 0 : 0.6 }} />

      {/* LumiGuard strips */}
      {marked && (
        <>
          <g fill={NIGHT.strip} filter={`url(#glow-${uid})`} className="lg-op" style={{ opacity: glowOn ? 0.32 * intensity : 0 }}>
            {strips}
          </g>
          <g className={t} style={{ fill: c.strip, opacity: night ? 0.25 + 0.6 * intensity : 1 }}>{strips}</g>
        </>
      )}

      {/* night vignette */}
      <rect width="1600" height="900" fill="#000" className="lg-op" style={{ opacity: night ? 0.08 : 0 }} />
    </svg>
  );
}

/** Crops of the scene for cards. */
export const CROPS = {
  stairs: "40 260 640 480",
  switch: "944 398 220 165",
  door: "660 226 560 420",
  corridor: "760 520 840 300",
  hero: "20 150 1140 760",
} as const;

/** A roll of LumiGuard™ tape, three-quarter view. */
export function RollArt({
  glow = false,
  className,
  label = "Rouleau LumiGuard™",
}: {
  glow?: boolean;
  className?: string;
  label?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const face = glow ? "#B8FF65" : "#E7EDCF";
  const side = glow ? "#8FD14A" : "#CBD3AE";
  return (
    <svg
      viewBox="0 0 240 200"
      className={cn("block", className)}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <defs>
        <filter id={`rg-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <linearGradient id={`rs-${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor={side} />
          <stop offset="0.5" stopColor={face} />
          <stop offset="1" stopColor={side} />
        </linearGradient>
      </defs>
      {glow && <ellipse cx="110" cy="96" rx="78" ry="62" fill="#B8FF65" opacity="0.28" filter={`url(#rg-${uid})`} />}
      {/* tape tail */}
      <path d="M170 120 C 196 150, 214 168, 236 176 L 232 190 C 206 182, 184 164, 160 134 z" fill={face} opacity="0.95" />
      {/* roll body */}
      <path d="M40 80 v40 a70 44 0 0 0 140 0 v-40 z" fill={`url(#rs-${uid})`} />
      <ellipse cx="110" cy="80" rx="70" ry="44" fill={face} />
      {Array.from({ length: 5 }, (_, i) => (
        <ellipse key={i} cx="110" cy="80" rx={62 - i * 6} ry={39 - i * 3.6} fill="none" stroke={side} strokeOpacity="0.35" strokeWidth="1" />
      ))}
      {/* core */}
      <ellipse cx="110" cy="80" rx="30" ry="19" fill="#2A3A31" />
      <ellipse cx="110" cy="84" rx="24" ry="14" fill="#101A15" />
    </svg>
  );
}
