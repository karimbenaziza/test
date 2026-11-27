import { useId } from "react";

/**
 * Studio-style render of a LumiGuard™ roll (for gallery images, rasterised to PNG).
 * Daylight: pale yellow-green photoluminescent face, kraft cardboard core.
 * Night: same roll emitting a soft green glow (no exaggerated bloom).
 */
export function RollPhoto({ glow = false, className, tail = true }: { glow?: boolean; className?: string; tail?: boolean }) {
  const id = useId().replace(/:/g, "");
  const face = glow ? "#C9FF7E" : "#EEF2D8";
  const faceEdge = glow ? "#8FD14A" : "#D9DFBF";
  const sideL = glow ? "#4E7F25" : "#B9C09C";
  const sideM = glow ? "#A8EB5E" : "#F2F5E2";
  const sideR = glow ? "#3F6A1D" : "#A7AE8A";

  return (
    <svg viewBox="0 0 400 320" className={className} aria-hidden>
      <defs>
        <linearGradient id={`side-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor={sideL} />
          <stop offset="0.38" stopColor={sideM} />
          <stop offset="0.62" stopColor={sideM} />
          <stop offset="1" stopColor={sideR} />
        </linearGradient>
        <radialGradient id={`face-${id}`} cx="0.42" cy="0.38" r="0.75">
          <stop offset="0" stopColor={glow ? "#E6FFC0" : "#FBFCF2"} />
          <stop offset="0.7" stopColor={face} />
          <stop offset="1" stopColor={faceEdge} />
        </radialGradient>
        <linearGradient id={`core-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#8E6A43" />
          <stop offset="0.5" stopColor="#C9A273" />
          <stop offset="1" stopColor="#7C5B38" />
        </linearGradient>
        <linearGradient id={`hole-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050505" />
          <stop offset="1" stopColor={glow ? "#1A2A12" : "#2A2620"} />
        </linearGradient>
        <linearGradient id={`tail-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={glow ? "#9BE04F" : "#DDE3C4"} />
          <stop offset="1" stopColor={face} />
        </linearGradient>
        <filter id={`blur-${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id={`soft-${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* contact shadow / glow pool */}
      <ellipse cx="205" cy="262" rx="160" ry="24" fill={glow ? "#B8FF65" : "#000"} opacity={glow ? 0.22 : 0.32} filter={`url(#blur-${id})`} />
      {glow && <ellipse cx="200" cy="160" rx="170" ry="110" fill="#B8FF65" opacity="0.2" filter={`url(#blur-${id})`} />}

      {/* tape tail */}
      {tail && (
        <path d="M318 196 C 340 226, 360 250, 398 262 L 394 284 C 352 272, 326 244, 300 210 Z" fill={`url(#tail-${id})`} opacity="0.97" />
      )}

      {/* body */}
      <path d="M60 130 v80 a140 70 0 0 0 280 0 v-80 a140 70 0 0 1 -280 0z" fill={`url(#side-${id})`} />
      <path d="M60 206 a140 70 0 0 0 280 0" fill="none" stroke={glow ? "#2E4F16" : "#8F9673"} strokeOpacity="0.5" strokeWidth="2" />
      {/* face with winding layers */}
      <ellipse cx="200" cy="130" rx="140" ry="70" fill={`url(#face-${id})`} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <ellipse key={i} cx="200" cy="130" rx={132 - i * 10} ry={66 - i * 5} fill="none" stroke={faceEdge} strokeOpacity={0.35} strokeWidth="1" />
      ))}
      {/* kraft core */}
      <ellipse cx="200" cy="130" rx="64" ry="32" fill={`url(#core-${id})`} />
      <ellipse cx="200" cy="131" rx="55" ry="27" fill={`url(#hole-${id})`} />
      <path d="M145 131 a55 27 0 0 0 110 0 v14 a55 27 0 0 1 -110 0z" fill="#6B4E31" opacity="0.55" />
      {/* specular */}
      <ellipse cx="165" cy="96" rx="42" ry="9" fill="#fff" opacity={glow ? 0.25 : 0.45} filter={`url(#soft-${id})`} />
      <rect x="128" y="150" width="14" height="80" rx="7" fill="#fff" opacity={glow ? 0.12 : 0.3} filter={`url(#soft-${id})`} />
    </svg>
  );
}
