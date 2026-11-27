"use client";

import { Lightbulb, LightbulbOff, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

import { HERO, STORE } from "@/lib/lumiguard/product";
import { fcfa, STARTING_PRICE } from "@/lib/lumiguard/pricing";
import { getCreativeVariant, track, type CreativeVariant } from "@/lib/lumiguard/track";
import { cn } from "@/lib/utils";

import { BeforeAfterSlider } from "./before-after-slider";
import { Cta } from "./primitives";
import { CROPS, HomeScene, RollArt } from "./scene";

/** Day / outage switch, shared look for hero and elsewhere. */
export function DayNightToggle({ night, onChange }: { night: boolean; onChange: (night: boolean) => void }) {
  return (
    <div role="group" aria-label="Simuler une coupure de courant" className="inline-flex rounded-full bg-black/55 p-1 ring-1 ring-white/15 backdrop-blur">
      {[
        { v: false, label: "Lumière", Icon: Lightbulb },
        { v: true, label: "Courant coupé", Icon: LightbulbOff },
      ].map(({ v, label, Icon }) => (
        <button
          key={label}
          type="button"
          aria-pressed={night === v}
          onClick={() => {
            onChange(v);
            track("day_night_toggle", { night: v });
          }}
          className={cn(
            "flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 font-body text-[13px] font-semibold transition-colors",
            night === v ? "bg-lg-ivory text-lg-night" : "text-lg-ivory/75 hover:text-lg-ivory"
          )}
        >
          <Icon className="h-4 w-4" aria-hidden />
          {label}
        </button>
      ))}
    </div>
  );
}

export function CinematicHero() {
  const [variant, setVariant] = useState<CreativeVariant>("A");
  const [night, setNight] = useState(false);
  const [marked, setMarked] = useState(true);

  // Cinematic opening: the lights go out ~1.4 s after load (variant A),
  // or the landmarks appear in an already dark room (variant B).
  useEffect(() => {
    const v = getCreativeVariant();
    setVariant(v);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (v === "B") {
      setNight(true);
      setMarked(false);
      const t = setTimeout(() => setMarked(true), reduce ? 0 : 2200);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setNight(true), reduce ? 0 : 1400);
    return () => clearTimeout(t);
  }, []);

  const caption =
    variant === "B" && !marked
      ? "Où est l'interrupteur ?"
      : night
        ? marked
          ? "Coupure de courant : vos repères restent visibles."
          : "Coupure de courant."
        : "Le jour, LumiGuard™ capte la lumière.";

  return (
    <section id="top" className="relative overflow-hidden bg-lg-night text-lg-ivory">
      {/* soft forest ambience */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[720px] rounded-full bg-lg-forest/70 blur-[120px]" />

      <div className="container relative grid items-center gap-8 pb-14 pt-8 sm:pt-12 lg:min-h-[calc(100svh-40px)] lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:pb-20">
        <div className="lg-rise">
          <div className="flex items-center gap-2.5">
            <RollArt glow className="w-9" label="" />
            <p className="font-body text-[12px] font-semibold uppercase tracking-[0.2em] text-lg-glow">
              LumiGuard™ · Ruban photoluminescent
            </p>
          </div>

          <h1 className="mt-5 font-display text-[2.55rem] font-extrabold leading-[0.98] tracking-[-0.035em] text-balance min-[390px]:text-[2.8rem] sm:text-6xl lg:text-[4.6rem]">
            {HERO.headline}
          </h1>

          <p className="mt-5 max-w-xl font-body text-[17px] leading-relaxed text-lg-ivory/75 sm:text-lg">{HERO.subheadline}</p>

          <p className="mt-6 font-body text-sm text-lg-ivory/60">
            À partir de <strong className="font-display text-2xl font-extrabold tracking-tight text-lg-ivory">{fcfa(STARTING_PRICE)}</strong>
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Cta id="hero-cta" href="#commander" onClick={() => track("hero_cta_click", { cta: "primary" })} data-testid="hero-cta">
              {HERO.primaryCta}
            </Cta>
            <Cta variant="ghost" arrow={false} href="#fonctionnement" onClick={() => track("hero_cta_click", { cta: "secondary" })}>
              {HERO.secondaryCta}
            </Cta>
          </div>

          {STORE.cashOnDelivery && (
            <p className="mt-4 flex items-center gap-2 font-body text-sm text-lg-ivory/70">
              <ShieldCheck className="h-4 w-4 text-lg-glow" aria-hidden />
              {HERO.reassurance}
            </p>
          )}
        </div>

        {/* Visual */}
        <div className="lg-rise relative" style={{ animationDelay: "120ms" }}>
          {variant === "C" ? (
            <BeforeAfterSlider viewBox={CROPS.stairs} className="aspect-[4/3]" initial={55} />
          ) : (
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] ring-1 ring-white/10">
              <HomeScene night={night} marked={marked} viewBox={CROPS.hero} />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-black/70 to-transparent p-3 pt-16 sm:p-4">
                <p aria-live="polite" className="max-w-[60%] font-body text-[13px] font-medium text-lg-ivory/90 sm:text-sm">
                  {caption}
                </p>
                <DayNightToggle
                  night={night}
                  onChange={(v) => {
                    setNight(v);
                    setMarked(true);
                  }}
                />
              </div>
            </div>
          )}
          {/* product in hand */}
          <div className="absolute -right-3 -top-8 hidden w-24 rotate-[10deg] sm:block lg:-right-6 lg:w-32" aria-hidden>
            <RollArt glow={night} label="" />
          </div>
          <p className="mt-3 text-right font-body text-[11px] text-lg-ivory/40">
            Illustration. La lueur réelle dépend de la lumière reçue avant la coupure.
          </p>
        </div>
      </div>
    </section>
  );
}
