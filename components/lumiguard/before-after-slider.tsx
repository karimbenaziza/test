"use client";

import { MoveHorizontal } from "lucide-react";
import { useRef, useState } from "react";

import { track } from "@/lib/lumiguard/track";
import { cn } from "@/lib/utils";

import { HomeScene } from "./scene";

/**
 * Same room, same outage, same camera: the only difference is the tape.
 * A native range input drives the split, so it works with touch, mouse and
 * keyboard, and screen readers announce the value.
 */
export function BeforeAfterSlider({
  viewBox,
  className,
  initial = 50,
  compact = false,
}: {
  viewBox?: string;
  className?: string;
  initial?: number;
  compact?: boolean;
}) {
  const [pos, setPos] = useState(initial);
  const reported = useRef(false);

  const onChange = (v: number) => {
    setPos(v);
    if (!reported.current) {
      reported.current = true;
      track("compare_slider");
    }
  };

  return (
    <div className={cn("relative select-none overflow-hidden rounded-[28px] bg-lg-night ring-1 ring-white/10", className)}>
      {/* After (full) */}
      <HomeScene night marked viewBox={viewBox} label="Avec LumiGuard™ : marches, interrupteur et encadrement repérables" />
      {/* Before (clipped to the left part) */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden>
        <HomeScene night marked={false} viewBox={viewBox} label="Sans LumiGuard™" />
      </div>

      {/* divider */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }} aria-hidden>
        <div className="absolute inset-y-0 -translate-x-1/2 border-l border-lg-ivory/70" />
        <div className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lg-ivory text-lg-night shadow-lg">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>

      <span className={cn("pointer-events-none absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1.5 font-body font-semibold text-lg-ivory backdrop-blur", compact ? "text-[10px]" : "text-xs")}>
        Sans LumiGuard™
      </span>
      <span className={cn("pointer-events-none absolute right-3 top-3 rounded-full bg-lg-glow px-3 py-1.5 font-body font-semibold text-lg-night", compact ? "text-[10px]" : "text-xs")}>
        Avec LumiGuard™
      </span>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label="Comparer sans et avec LumiGuard™"
        aria-valuetext={`${pos} % sans LumiGuard™`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        data-testid="compare-slider"
      />
    </div>
  );
}
