"use client";

import { BatteryWarning, PlugZap, Scissors } from "lucide-react";
import type { ReactNode } from "react";

import { RollPhoto } from "@/components/lumiguard/roll-photo";
import { fcfa, PACKS, priceOf } from "@/lib/lumiguard/pricing";

/**
 * Product-centred gallery set #2 (1080×1080). Same approved copy, same angle
 * (coupures d'électricité). Rendered visuals, labelled as illustrations.
 * Export: node scripts/lumiguard-assets.mjs http://localhost:3100/lumiguard/photos public/lumiguard/photos
 */

const G = "#B8FF65";
const H = "font-display font-extrabold tracking-[-0.035em] leading-[1.0]";
const NIGHT_BG = "radial-gradient(ellipse at 50% 55%, #16261D 0%, #0A110D 55%, #050806 100%)";
const DAY_BG = "radial-gradient(ellipse at 50% 35%, #FFFFFF 0%, #F1F0E8 55%, #DEDCD0 100%)";

function Frame({ asset, bg, dark = true, children }: { asset: string; bg: string; dark?: boolean; children: ReactNode }) {
  return (
    <div data-asset={asset} className={`relative h-[1080px] w-[1080px] overflow-hidden font-body ${dark ? "text-lg-ivory" : "text-lg-night"}`} style={{ background: bg }}>
      {children}
      <span className={`absolute bottom-5 right-7 text-[16px] ${dark ? "text-white/35" : "text-black/35"}`}>Visuel d'illustration</span>
    </div>
  );
}

function Brand({ dark = true }: { dark?: boolean }) {
  return <p className={`text-[22px] font-semibold uppercase tracking-[0.24em] ${dark ? "text-lg-glow" : "text-lg-forest"}`}>LumiGuard™ · Ruban photoluminescent</p>;
}

const Chip = ({ children, solid }: { children: ReactNode; solid?: boolean }) => (
  <span className={`rounded-full px-6 py-3 text-[24px] font-bold ${solid ? "bg-lg-glow text-lg-night" : "bg-white/10 text-lg-ivory"}`}>{children}</span>
);

/** Glowing strip with tight halo (no room-filling bloom). */
const Strip = ({ d, w = 14 }: { d: string; w?: number }) => (
  <>
    <path d={d} stroke={G} strokeWidth={w + 18} strokeLinecap="round" fill="none" opacity="0.16" style={{ filter: "blur(8px)" }} />
    <path d={d} stroke={G} strokeWidth={w} strokeLinecap="round" fill="none" opacity="0.95" />
  </>
);

export default function Photos() {
  return (
    <div className="flex flex-col gap-10 bg-neutral-500 p-10">
      {/* P1 — Packshot */}
      <Frame asset="p1-packshot" bg={NIGHT_BG}>
        <div className="p-16">
          <Brand />
          <p className={`${H} mt-6 text-[96px]`}>Vos repères, même dans le noir.</p>
        </div>
        <RollPhoto glow className="absolute bottom-[90px] left-1/2 w-[760px] -translate-x-1/2" />
        <div className="absolute bottom-16 left-16 flex gap-3">
          <Chip solid>Payez à la livraison</Chip>
          <Chip>Livraison offerte</Chip>
        </div>
      </Frame>

      {/* P2 — Same roll, day / night */}
      <Frame asset="p2-jour-nuit" bg={NIGHT_BG}>
        <div className="absolute inset-y-0 left-0 w-1/2" style={{ background: DAY_BG }} />
        <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
          <RollPhoto className="absolute left-[60px] top-[300px] w-[880px]" />
        </div>
        <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden">
          <RollPhoto glow className="absolute right-[60px] top-[300px] w-[880px]" />
        </div>
        <span className="absolute left-10 top-10 rounded-full bg-lg-night px-6 py-3 text-[26px] font-semibold text-lg-ivory">Le jour</span>
        <span className="absolute right-10 top-10 rounded-full bg-lg-glow px-6 py-3 text-[26px] font-semibold text-lg-night">Dans le noir</span>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050806] via-[#050806]/90 to-transparent p-14 pt-32">
          <p className={`${H} text-[56px]`}>Le jour, il capte la lumière. Dans le noir, il révèle vos repères.</p>
        </div>
      </Frame>

      {/* P3 — Staircase close-up */}
      <Frame asset="p3-marches" bg="#0B110E">
        <svg viewBox="0 0 1080 1080" className="absolute inset-0 h-full w-full" aria-hidden>
          {/* steps receding upward */}
          {[
            { y: 900, h: 180, inset: 0, riser: 200 },
            { y: 600, h: 100, inset: 90, riser: 140 },
            { y: 390, h: 70, inset: 170, riser: 100 },
          ].map((s, i) => (
            <g key={i}>
              <path d={`M${s.inset} ${s.y - s.riser}H${1080 - s.inset}V${s.y}H${s.inset}Z`} fill={["#1A2520", "#17211C", "#141D18", "#121A16"][i]} />
              <path d={`M${s.inset - 40} ${s.y}H${1120 - s.inset}L${1080 - s.inset + 60} ${s.y + s.h}H${s.inset - 60}Z`} fill={["#24302A", "#202B25", "#1C2621", "#19221D"][i]} />
            </g>
          ))}
          {/* glowing nosings */}
          <Strip d="M40 600H1040" w={16} />
          <Strip d="M120 390H960" w={12} />
          <Strip d="M-20 900H1100" w={20} />
          {/* handrail */}
          <path d="M1010 120 L 760 1080" stroke="#2C3832" strokeWidth="22" />
        </svg>
        <RollPhoto glow className="absolute bottom-[40px] left-[40px] w-[420px]" />
        <div className="relative p-16">
          <Brand />
          <p className={`${H} mt-5 text-[84px]`}>Repérez vos marches.</p>
          <p className="mt-4 max-w-[760px] text-[32px] leading-snug text-lg-ivory/80">Marquez les contours de vos escaliers pour mieux les distinguer dans l'obscurité.</p>
        </div>
      </Frame>

      {/* P4 — Switch close-up */}
      <Frame asset="p4-interrupteur" bg="radial-gradient(ellipse at 60% 50%, #1B2620 0%, #0C120F 70%)">
        <svg viewBox="0 0 1080 1080" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect x="660" y="400" width="280" height="420" rx="32" fill="#28332D" />
          <rect x="678" y="418" width="244" height="384" rx="24" fill="#2E3A33" />
          <rect x="750" y="500" width="100" height="220" rx="18" fill="#1F2924" />
          <rect x="762" y="512" width="76" height="98" rx="12" fill="#3A4740" />
          <rect x="632" y="372" width="336" height="476" rx="46" fill="none" stroke={G} strokeWidth="44" opacity="0.15" style={{ filter: "blur(10px)" }} />
          <rect x="632" y="372" width="336" height="476" rx="46" fill="none" stroke={G} strokeWidth="18" opacity="0.95" />
          <rect x="0" y="930" width="1080" height="150" fill="#161F1B" />
        </svg>
        <RollPhoto glow className="absolute bottom-[60px] left-[50px] w-[400px]" />
        <div className="relative p-16">
          <Brand />
          <p className={`${H} mt-5 max-w-[560px] text-[72px]`}>Retrouvez vos interrupteurs.</p>
          <p className="mt-5 max-w-[520px] text-[32px] leading-snug text-lg-ivory/80">Identifiez plus facilement leur emplacement sans chercher à tâtons.</p>
        </div>
      </Frame>

      {/* P5 — Door frame */}
      <Frame asset="p5-passage" bg="#121A16">
        <svg viewBox="0 0 1080 1080" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect x="0" y="900" width="1080" height="180" fill="#0D1310" />
          <rect x="520" y="330" width="380" height="570" fill="#050806" />
          <Strip d="M510 900V320H910V900" w={18} />
          <Strip d="M530 902H890" w={10} />
        </svg>
        <RollPhoto glow className="absolute bottom-[70px] left-[60px] w-[380px]" />
        <div className="relative p-16">
          <Brand />
          <p className={`${H} mt-5 max-w-[440px] text-[84px]`}>Identifiez vos passages.</p>
          <p className="mt-5 max-w-[420px] text-[32px] leading-snug text-lg-ivory/80">Créez des repères autour des endroits importants de votre maison.</p>
        </div>
      </Frame>

      {/* P6 — Installation */}
      <Frame asset="p6-installation" bg={NIGHT_BG}>
        <div className="relative p-16">
          <Brand />
          <p className={`${H} mt-5 text-[84px]`}>Une installation simple.</p>
          <p className="mt-4 max-w-[860px] text-[32px] leading-snug text-lg-ivory/80">Coupez à la longueur voulue, retirez la protection, appuyez sur une surface propre et sèche.</p>
        </div>
        <RollPhoto glow className="absolute bottom-[150px] left-[30px] w-[560px]" tail={false} />
        {/* cut strip, glowing */}
        <div className="absolute bottom-[220px] right-[70px] h-[46px] w-[400px] rotate-[-8deg] rounded-[6px] bg-lg-glow shadow-[0_0_40px_6px_rgba(184,255,101,0.35)]">
          <div className="absolute inset-y-0 right-0 w-[120px] rounded-r-[6px] bg-white/45" />
        </div>
        <Scissors className="absolute bottom-[300px] right-[150px] h-[150px] w-[150px] rotate-[-20deg] text-lg-ivory/85" strokeWidth={1.4} />
        <div className="absolute bottom-16 left-16 right-16 flex justify-between gap-4">
          {["1 · Coupez", "2 · Retirez", "3 · Appuyez"].map((t, i) => (
            <span key={t} className={`rounded-full px-7 py-3 text-[28px] font-bold ${i === 2 ? "bg-lg-glow text-lg-night" : "bg-white/10 text-lg-ivory"}`}>{t}</span>
          ))}
        </div>
      </Frame>

      {/* P7 — No power needed */}
      <Frame asset="p7-sans-branchement" bg={NIGHT_BG}>
        <div className="relative p-16">
          <Brand />
          <p className={`${H} mt-5 text-[84px]`}>Sans branchement électrique.</p>
          <p className="mt-4 max-w-[860px] text-[32px] leading-snug text-lg-ivory/80">Ni pile, ni câble, ni prise : le ruban se recharge à la lumière.</p>
        </div>
        <RollPhoto glow className="absolute bottom-[130px] left-1/2 w-[620px] -translate-x-1/2" />
        <div className="absolute bottom-16 left-16 right-16 flex justify-center gap-5">
          {[
            [BatteryWarning, "Sans pile"],
            [PlugZap, "Sans prise"],
          ].map(([Icon, t]) => {
            const I = Icon as typeof PlugZap;
            return (
              <span key={String(t)} className="flex items-center gap-3 rounded-full bg-white/10 px-7 py-4 text-[28px] font-bold">
                <I className="h-9 w-9 text-lg-glow" /> {String(t)}
              </span>
            );
          })}
        </div>
      </Frame>

      {/* P8 — Packs */}
      <Frame asset="p8-packs" bg={NIGHT_BG}>
        <div className="p-14">
          <Brand />
          <p className={`${H} mt-5 text-[70px]`}>Plus de repères. Plus d'économies.</p>
          <div className="mt-12 space-y-8">
            {PACKS.map((p) => {
              const pr = priceOf(p);
              const rec = p.id === "maison";
              return (
                <div
                  key={p.id}
                  className={`relative flex items-center gap-4 rounded-[30px] px-7 py-8 ${rec ? "bg-lg-forest ring-[4px] ring-lg-glow shadow-[0_0_50px_-6px_rgba(184,255,101,0.45)]" : "bg-white/[0.06] ring-2 ring-white/15"}`}
                >
                  {p.badge && <span className={`absolute -top-5 right-8 rounded-full px-5 py-2 text-[22px] font-bold ${rec ? "bg-lg-glow text-lg-night" : "bg-lg-ivory text-lg-night"}`}>{p.badge}</span>}
                  <div className="flex w-[300px] shrink-0 items-end">
                    {Array.from({ length: p.rolls }, (_, i) => (
                      <RollPhoto key={i} glow tail={false} className={`w-[150px] ${i > 0 ? "-ml-[75px]" : ""}`} />
                    ))}
                  </div>
                  <div className="flex-1">
                    <p className="font-display text-[38px] font-extrabold leading-tight">{p.name}</p>
                    <p className="text-[24px] text-lg-ivory/65">{p.rolls} rouleau{p.rolls > 1 ? "x" : ""}{p.discountPct > 0 && ` · −${p.discountPct} %`}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-display text-[42px] font-extrabold ${rec ? "text-lg-glow" : ""}`}>{fcfa(pr.total)}</p>
                    {p.discountPct > 0 && <p className="text-[24px] text-lg-ivory/45 line-through">{fcfa(pr.regular)}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Frame>

      {/* P9 — Closing */}
      <Frame asset="p9-commande" bg={NIGHT_BG}>
        <RollPhoto glow className="absolute right-[-80px] top-[260px] w-[720px] rotate-[-6deg]" />
        <div className="relative flex h-full flex-col justify-between p-16">
          <div>
            <Brand />
            <p className={`${H} mt-6 max-w-[620px] text-[92px]`}>Le courant est coupé ? Gardez vos repères.</p>
          </div>
          <div>
            <p className="text-[30px] text-lg-ivory/75">
              À partir de <b className="font-display text-[64px] text-lg-ivory">22 900 FCFA</b>
            </p>
            <div className="mt-6 flex gap-3">
              <Chip solid>Commandez maintenant, payez à la livraison</Chip>
              <Chip>Livraison offerte</Chip>
            </div>
          </div>
        </div>
      </Frame>
    </div>
  );
}
