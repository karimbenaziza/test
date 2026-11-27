"use client";

import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { RollArt } from "./scene";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-lg-glow", className)}>
      {children}
    </p>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  sub,
  tone = "dark",
  className,
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      {eyebrow && <Eyebrow className={tone === "light" ? "text-lg-forest" : undefined}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={cn(
          "mt-3 font-display text-[2rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-balance sm:text-5xl",
          tone === "dark" ? "text-lg-ivory" : "text-lg-night"
        )}
      >
        {title}
      </h2>
      {sub && (
        <p className={cn("mx-auto mt-4 max-w-2xl text-base leading-relaxed sm:text-lg", tone === "dark" ? "text-lg-ivory/70" : "text-lg-night/65")}>
          {sub}
        </p>
      )}
    </div>
  );
}

type CtaProps = ComponentPropsWithoutRef<"a"> & { variant?: "glow" | "ghost" | "dark"; arrow?: boolean };

export function Cta({ variant = "glow", arrow = true, className, children, ...rest }: CtaProps) {
  return (
    <a
      {...rest}
      className={cn(
        "group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-7 font-body text-[15px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lg-glow focus-visible:ring-offset-2 focus-visible:ring-offset-lg-night active:scale-[0.98]",
        variant === "glow" &&
          "bg-lg-glow text-lg-night shadow-[0_10px_40px_-12px_rgba(184,255,101,0.65)] hover:-translate-y-0.5 hover:shadow-[0_16px_50px_-12px_rgba(184,255,101,0.8)]",
        variant === "ghost" && "border border-lg-ivory/20 text-lg-ivory hover:border-lg-ivory/50 hover:bg-white/5",
        variant === "dark" && "bg-lg-night text-lg-ivory hover:-translate-y-0.5 hover:bg-lg-forest",
        className
      )}
    >
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />}
    </a>
  );
}

/** Stack of N rolls for pack visuals. */
export function RollStack({ n, glow, size = "md" }: { n: number; glow?: boolean; size?: "sm" | "md" }) {
  const w = size === "sm" ? "w-10" : "w-16 sm:w-20";
  return (
    <div className="flex items-end" aria-label={`${n} rouleau${n > 1 ? "x" : ""}`} role="img">
      {Array.from({ length: n }, (_, i) => (
        <RollArt key={i} glow={glow} label="" className={cn(w, i > 0 && "-ml-4 sm:-ml-5")} />
      ))}
    </div>
  );
}
