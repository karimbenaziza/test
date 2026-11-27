"use client";

import type { ReactNode } from "react";
import { ClipboardCheck, DoorOpen, Footprints, HandCoins, PlugZap, Scissors, ToggleRight, Truck } from "lucide-react";

import { CROPS, HomeScene, RollArt } from "@/components/lumiguard/scene";
import { fcfa, PACKS, priceOf } from "@/lib/lumiguard/pricing";

/**
 * Store gallery images (1080×1080) for the eComPRO product page.
 * Exported by `scripts/lumiguard-assets.mjs http://…/lumiguard/gallery public/lumiguard/gallery`.
 */

const SQ_ = "relative h-[1080px] w-[1080px] overflow-hidden";
const SQUARE_STAIRS = "40 230 660 660";
const SQUARE_ROOM = "200 40 860 860";

function Frame({ asset, children, className = "bg-lg-night text-lg-ivory" }: { asset: string; children: ReactNode; className?: string }) {
  return (
    <div data-asset={asset} className={`${SQ_} font-body ${className}`}>
      {children}
    </div>
  );
}

function Brand({ dark = true }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <RollArt glow={dark} className="w-12" label="" />
      <span className={`text-[22px] font-semibold uppercase tracking-[0.22em] ${dark ? "text-lg-glow" : "text-lg-forest"}`}>LumiGuard™</span>
    </div>
  );
}

const H = "font-display font-extrabold tracking-[-0.035em] leading-[1.0]";

export default function Gallery() {
  return (
    <div className="flex flex-col gap-10 bg-neutral-500 p-10">
      {/* 1 — Hero */}
      <Frame asset="g1-hero">
        <div className="absolute inset-0">
          <HomeScene night marked viewBox={SQUARE_ROOM} />
        </div>
        <div className="absolute inset-x-0 top-0 h-[560px] bg-gradient-to-b from-lg-night via-lg-night/85 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[260px] bg-gradient-to-t from-lg-night via-lg-night/80 to-transparent" />
        <div className="relative p-16">
          <Brand />
          <p className={`${H} mt-8 text-[92px]`}>Le courant est coupé ? Gardez vos repères.</p>
        </div>
        <div className="absolute bottom-14 left-16 right-16 flex items-end justify-between">
          <p className="text-[30px] text-lg-ivory/85">Escaliers · Interrupteurs · Passages</p>
          <span className="rounded-full bg-lg-glow px-7 py-3 text-[26px] font-bold text-lg-night">Payez à la livraison</span>
        </div>
      </Frame>

      {/* 2 — Day vs outage, same room */}
      <Frame asset="g2-jour-nuit">
        <div className="absolute inset-0">
          <HomeScene night={false} marked viewBox={SQUARE_ROOM} />
        </div>
        <div className="absolute inset-0" style={{ clipPath: "inset(0 0 0 50%)" }}>
          <HomeScene night marked viewBox={SQUARE_ROOM} />
        </div>
        <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-lg-ivory/80" />
        <span className="absolute left-8 top-8 rounded-full bg-black/60 px-6 py-3 text-[26px] font-semibold">Lumière allumée</span>
        <span className="absolute right-8 top-8 rounded-full bg-lg-glow px-6 py-3 text-[26px] font-semibold text-lg-night">Courant coupé</span>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-lg-night via-lg-night/90 to-transparent p-14 pt-40">
          <p className={`${H} text-[58px]`}>Le jour, il capte la lumière. Dans le noir, il révèle vos repères.</p>
        </div>
      </Frame>

      {/* 3 — Before / after, staircase */}
      <Frame asset="g3-avant-apres">
        <div className="absolute inset-0">
          <HomeScene night marked viewBox={SQUARE_STAIRS} />
        </div>
        <div className="absolute inset-0" style={{ clipPath: "inset(0 50% 0 0)" }}>
          <HomeScene night marked={false} viewBox={SQUARE_STAIRS} />
        </div>
        <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-lg-ivory/80" />
        <span className="absolute left-8 top-8 rounded-full bg-black/60 px-6 py-3 text-[26px] font-semibold">Sans LumiGuard™</span>
        <span className="absolute right-8 top-8 rounded-full bg-lg-glow px-6 py-3 text-[26px] font-semibold text-lg-night">Avec LumiGuard™</span>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-lg-night via-lg-night/90 to-transparent p-14 pt-40">
          <p className={`${H} text-[60px]`}>Même maison. Même coupure. Des repères en plus.</p>
        </div>
      </Frame>

      {/* 4 — Problem */}
      <Frame asset="g4-probleme">
        <div className="p-14">
          <p className={`${H} text-[64px]`}>Il suffit que le courant soit coupé…</p>
          <div className="mt-10 grid grid-cols-3 gap-5">
            {[
              ["Où est l'interrupteur ?", CROPS.switch],
              ["Où commence la prochaine marche ?", CROPS.stairs],
              ["Où se trouve le passage ?", CROPS.door],
            ].map(([q, c]) => (
              <div key={q} className="overflow-hidden rounded-[28px] bg-[#0B110E] ring-1 ring-white/10">
                <div className="h-[420px]">
                  <HomeScene night marked={false} viewBox={c} />
                </div>
                <p className="p-6 font-display text-[30px] font-bold leading-tight">{q}</p>
              </div>
            ))}
          </div>
          <p className={`${H} mt-12 text-[46px]`}>
            Et si vos repères restaient visibles, <span className="text-lg-glow">même sans électricité ?</span>
          </p>
        </div>
      </Frame>

      {/* 5 — Use cases */}
      <Frame asset="g5-utilisations">
        <div className="p-14">
          <p className={`${H} text-[60px]`}>Un rouleau. Plusieurs façons de garder vos repères.</p>
          <div className="mt-10 grid grid-cols-2 gap-5">
            {[
              ["Escaliers", CROPS.stairs],
              ["Interrupteurs", CROPS.switch],
              ["Encadrements de portes", CROPS.door],
              ["Couloirs", CROPS.corridor],
            ].map(([t, c]) => (
              <div key={t} className="relative h-[340px] overflow-hidden rounded-[28px] ring-1 ring-white/10">
                <HomeScene night marked viewBox={c} />
                <span className="absolute bottom-5 left-5 rounded-full bg-black/65 px-5 py-2.5 text-[26px] font-semibold">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </Frame>

      {/* 6 — How it works */}
      <Frame asset="g6-fonctionnement" className="bg-lg-ivory text-lg-night">
        <div className="p-14">
          <Brand dark={false} />
          <p className={`${H} mt-6 text-[60px]`}>Comment ça marche ?</p>
          <div className="mt-12 space-y-7">
            {[
              ["01", "Installez", "Sur une surface propre, sèche et lisse.", <RollArt key="a" className="w-32" label="" />],
              ["02", "Exposez à la lumière", "Soleil ou éclairage de la maison.", <RollArt key="b" className="w-32" label="" />],
              ["03", "Retrouvez vos repères", "Dans le noir, les zones marquées restent visibles.", <RollArt key="c" glow className="w-32" label="" />],
            ].map(([n, t, d, v], i) => (
              <div key={String(n)} className={`flex items-center gap-8 rounded-[28px] px-8 py-10 ${i === 2 ? "bg-lg-night text-lg-ivory" : "bg-white"}`}>
                <div className="flex h-[150px] w-[180px] shrink-0 items-center justify-center">{v}</div>
                <div>
                  <p className={`font-display text-[26px] font-bold ${i === 2 ? "text-lg-glow" : "text-lg-forest"}`}>{n}</p>
                  <p className="font-display text-[42px] font-extrabold leading-tight">{t}</p>
                  <p className={`text-[28px] ${i === 2 ? "text-lg-ivory/75" : "text-lg-night/65"}`}>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Frame>

      {/* 7 — Benefits */}
      <Frame asset="g7-avantages">
        <div className="p-14">
          <p className={`${H} text-[60px]`}>Quand tout s'éteint, l'essentiel reste repérable.</p>
          <div className="mt-14 grid grid-cols-2 gap-6">
            {[
              [ToggleRight, "Retrouvez vos interrupteurs"],
              [Footprints, "Repérez vos marches"],
              [DoorOpen, "Identifiez vos passages"],
              [PlugZap, "Sans pile ni branchement"],
              [Scissors, "Se découpe à la longueur voulue"],
              [HandCoins, "Payez à la livraison"],
            ].map(([Icon, t]) => {
              const I = Icon as typeof Truck;
              return (
                <div key={String(t)} className="flex h-[200px] items-center gap-6 rounded-[28px] bg-lg-forest/70 p-8 ring-1 ring-white/10">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-lg-night text-lg-glow">
                    <I className="h-10 w-10" />
                  </div>
                  <p className="font-display text-[32px] font-bold leading-tight">{String(t)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Frame>

      {/* 8 — The roll, day and night */}
      <Frame asset="g8-rouleau">
        <div className="absolute inset-y-0 left-0 w-1/2 bg-[#EFEDE4]" />
        <RollArt className="absolute left-[40px] top-[300px] w-[460px]" label="" />
        <RollArt glow className="absolute right-[40px] top-[300px] w-[460px]" label="" />
        <span className="absolute left-10 top-10 rounded-full bg-lg-night px-6 py-3 text-[26px] font-semibold text-lg-ivory">Le jour</span>
        <span className="absolute right-10 top-10 rounded-full bg-lg-glow px-6 py-3 text-[26px] font-semibold text-lg-night">Dans le noir</span>
        <div className="absolute inset-x-0 bottom-0 bg-lg-night p-12 text-center">
          <p className={`${H} text-[50px]`}>Sans pile. Sans prise. Il se recharge à la lumière.</p>
        </div>
      </Frame>

      {/* 9 — Packs */}
      <Frame asset="g9-packs" className="bg-lg-ivory text-lg-night">
        <div className="p-14">
          <p className={`${H} text-[64px]`}>Plus de repères. Plus d'économies.</p>
          <div className="mt-14 space-y-8">
            {PACKS.map((p) => {
              const pr = priceOf(p);
              const rec = p.id === "maison";
              return (
                <div key={p.id} className={`relative flex items-center gap-6 rounded-[30px] bg-white px-8 py-10 ${rec ? "ring-[5px] ring-lg-night" : "ring-2 ring-black/10"}`}>
                  {p.badge && (
                    <span className={`absolute -top-5 right-8 rounded-full px-5 py-2 text-[22px] font-bold ${rec ? "bg-lg-glow text-lg-night" : "bg-lg-night text-lg-glow"}`}>{p.badge}</span>
                  )}
                  <div className="flex w-[270px] shrink-0 items-end">
                    {Array.from({ length: p.rolls }, (_, i) => (
                      <RollArt key={i} className={`w-[120px] ${i > 0 ? "-ml-[45px]" : ""}`} label="" />
                    ))}
                  </div>
                  <div className="flex-1">
                    <p className="font-display text-[40px] font-extrabold leading-tight">{p.name}</p>
                    <p className="text-[26px] text-lg-night/60">
                      {p.rolls} rouleau{p.rolls > 1 ? "x" : ""}
                      {p.discountPct > 0 && ` · −${p.discountPct} %`}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-[44px] font-extrabold">{fcfa(pr.total)}</p>
                    {p.discountPct > 0 && <p className="text-[24px] text-lg-night/45 line-through">{fcfa(pr.regular)}</p>}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-10 flex items-center gap-3 text-[28px] font-semibold text-lg-forest">
            <ClipboardCheck className="h-8 w-8" /> Livraison offerte · Paiement à la livraison
          </p>
        </div>
      </Frame>
    </div>
  );
}
