"use client";

import { RollStack } from "@/components/lumiguard/primitives";
import { CROPS, HomeScene, RollArt } from "@/components/lumiguard/scene";

/**
 * Asset sheet: every illustration rendered at its export size so
 * `scripts/lumiguard-assets.mjs` can screenshot each [data-asset] node to PNG.
 * Not linked anywhere; excluded from indexing by its own metadata (see layout).
 */
const SQ = "h-[1080px] w-[1080px]";

export default function Assets() {
  return (
    <div className="flex flex-col gap-10 bg-neutral-500 p-10">
      {/* OG / social share 1200×630 */}
      <div data-asset="og" className="relative h-[630px] w-[1200px] overflow-hidden bg-lg-night text-lg-ivory">
        <div className="absolute inset-y-0 right-0 w-[620px]">
          <HomeScene night marked viewBox={CROPS.hero} />
        </div>
        <div className="absolute inset-y-0 left-[560px] w-[200px] bg-gradient-to-r from-lg-night to-transparent" />
        <div className="relative flex h-full w-[640px] flex-col justify-center pl-16">
          <div className="flex items-center gap-3">
            <RollArt glow className="w-14" label="" />
            <span className="font-body text-lg font-semibold uppercase tracking-[0.2em] text-lg-glow">LumiGuard™</span>
          </div>
          <p className="mt-6 font-display text-[64px] font-extrabold leading-[0.98] tracking-[-0.035em]">Le courant est coupé ? Gardez vos repères.</p>
          <p className="mt-6 font-body text-2xl text-lg-ivory/75">À partir de 22 900 FCFA · Paiement à la livraison</p>
        </div>
      </div>

      <div data-asset="roll-day" className={`${SQ} flex items-center justify-center bg-[#EFEDE4]`}>
        <RollArt className="w-[720px]" label="" />
      </div>
      <div data-asset="roll-night" className={`${SQ} flex items-center justify-center bg-lg-night`}>
        <RollArt glow className="w-[720px]" label="" />
      </div>
      {(["stairs", "switch", "door"] as const).map((k) => (
        <div key={k} data-asset={`scene-${k}`} className={SQ}>
          <HomeScene night marked viewBox={CROPS[k]} />
        </div>
      ))}
      {[1, 2, 3].map((n) => (
        <div key={n} data-asset={`pack-${n}`} className={`${SQ} flex flex-col items-center justify-center gap-10 bg-[#F5F5EF]`}>
          <div className="origin-center scale-[4]">
            <RollStack n={n} size="md" />
          </div>
          <p className="mt-24 font-display text-6xl font-extrabold text-lg-night">
            {n} rouleau{n > 1 ? "x" : ""}
          </p>
        </div>
      ))}
      <div data-asset="hero-mobile" className="h-[1350px] w-[1080px]">
        <HomeScene night marked viewBox="0 150 1140 1100" />
      </div>
    </div>
  );
}
