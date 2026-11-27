"use client";

import { BatteryWarning, DoorOpen, Footprints, PlugZap, ToggleRight } from "lucide-react";
import type { ReactNode } from "react";

import { RollPhoto } from "@/components/lumiguard/roll-photo";
import { CROPS, HomeScene } from "@/components/lumiguard/scene";
import { fcfa, PACKS, priceOf } from "@/lib/lumiguard/pricing";

/**
 * Single full-page landing image (1280×3840), same structure as the store's
 * AI-landing pages: 7 numbered sections + drawn "order" buttons. Approved copy,
 * power-outage angle only.
 * Export: node scripts/lumiguard-assets.mjs http://localhost:3100/lumiguard/lp public/lumiguard/lp
 */

const H = "font-display font-extrabold tracking-[-0.03em] leading-[1.02]";
const BG = "radial-gradient(ellipse at 30% 0%, #15271C 0%, #080D0B 45%), #080D0B";

function Num({ n }: { n: number }) {
  return (
    <span className="mr-5 inline-flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-full bg-lg-glow font-display text-[38px] font-extrabold text-lg-night shadow-[0_0_30px_rgba(184,255,101,0.45)]">
      {n}
    </span>
  );
}

function Title({ n, children }: { n: number; children: ReactNode }) {
  return (
    <div className="flex items-start">
      <Num n={n} />
      <p className={`${H} text-[60px]`}>{children}</p>
    </div>
  );
}

function OrderButton() {
  return (
    <div className="flex flex-col items-center">
      <span className="rounded-full bg-lg-glow px-14 py-6 text-center font-display text-[34px] font-extrabold uppercase leading-tight text-lg-night shadow-[0_0_50px_rgba(184,255,101,0.5),0_10px_0_#6FA52E]">
        Je commande —<br />je paie à la livraison
      </span>
      <p className="mt-5 text-[24px] text-lg-ivory/75">À partir de 22 900 FCFA · Livraison offerte</p>
    </div>
  );
}

const Glow = ({ c }: { c: string }) => <span className="text-lg-glow">{c}</span>;

export default function LandingImage() {
  return (
    <div className="bg-neutral-500 p-10">
      <div data-asset="lumiguard-full-page" className="relative flex h-[3840px] w-[1280px] flex-col justify-between overflow-hidden pb-10 pt-12 font-body text-lg-ivory" style={{ background: BG }}>
        {/* 1 — Hero */}
        <section className="relative px-16">
          <p className="text-[22px] font-semibold uppercase tracking-[0.24em] text-lg-glow">LumiGuard™ · Ruban photoluminescent</p>
          <div className="mt-6 flex items-start">
            <Num n={1} />
            <p className={`${H} max-w-[640px] text-[78px]`}>
              Le courant est coupé ? <Glow c="Gardez vos repères." />
            </p>
          </div>
          <p className="ml-[84px] mt-6 max-w-[560px] text-[28px] leading-snug text-lg-ivory/80">
            Vos escaliers, vos interrupteurs, vos zones de passage. Marquez les endroits essentiels de votre maison pour mieux les retrouver dans le noir.
          </p>
          <RollPhoto glow className="absolute right-[-40px] top-[90px] w-[620px]" />
          <div className="mt-14">
            <OrderButton />
          </div>
        </section>

        {/* 2 — Problem (620–1180) */}
        <section className="relative px-16">
          <Title n={2}>
            Il suffit que le courant <Glow c="soit coupé…" />
          </Title>
          <p className="ml-[84px] mt-4 max-w-[1000px] text-[26px] leading-snug text-lg-ivory/75">
            Vous cherchez l'interrupteur à tâtons. Vous avancez avec précaution dans le couloir. Vous essayez de distinguer les marches de l'escalier.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-6">
            {[
              ["Où est l'interrupteur ?", CROPS.switch],
              ["Où commence la prochaine marche ?", CROPS.stairs],
              ["Où se trouve le passage ?", CROPS.door],
            ].map(([q, crop]) => (
              <div key={q} className="overflow-hidden rounded-[26px] bg-[#0B110E] ring-1 ring-white/10">
                <div className="h-[200px]">
                  <HomeScene night marked={false} viewBox={crop} />
                </div>
                <p className="px-5 py-4 font-display text-[26px] font-bold leading-tight">{q}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3 — Solution (1180–1760) */}
        <section className="relative px-16">
          <Title n={3}>
            Voici LumiGuard™. <Glow c="Le jour, il capte la lumière." />
          </Title>
          <p className={`${H} ml-[84px] mt-2 text-[44px] text-lg-ivory/85`}>Dans le noir, il révèle vos repères.</p>
          <div className="relative mt-6 h-[280px] overflow-hidden rounded-[30px] ring-1 ring-white/10">
            <div className="absolute inset-y-0 left-0 w-1/2" style={{ background: "radial-gradient(ellipse at 50% 40%, #fff 0%, #ECEADF 70%)" }} />
            <RollPhoto className="absolute left-[40px] top-[-20px] w-[470px]" />
            <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden">
              <RollPhoto glow className="absolute left-[34px] top-[-20px] w-[470px]" />
            </div>
            <span className="absolute left-5 top-5 rounded-full bg-lg-night px-5 py-2 text-[22px] font-semibold">Le jour</span>
            <span className="absolute right-5 top-5 rounded-full bg-lg-glow px-5 py-2 text-[22px] font-semibold text-lg-night">Dans le noir</span>
          </div>
        </section>

        {/* 4 — Benefits (1760–2380) */}
        <section className="relative px-16">
          <Title n={4}>
            Quand tout s'éteint, <Glow c="l'essentiel reste repérable." />
          </Title>
          <div className="mt-8 grid grid-cols-3 gap-6">
            {[
              [ToggleRight, "Retrouvez vos interrupteurs", "Sans chercher à tâtons.", CROPS.switch],
              [Footprints, "Repérez vos marches", "Les contours de vos escaliers.", CROPS.stairs],
              [DoorOpen, "Identifiez vos passages", "Portes, couloirs, chambres.", CROPS.door],
            ].map(([Icon, t, d, crop]) => {
              const I = Icon as typeof ToggleRight;
              return (
                <div key={String(t)} className="overflow-hidden rounded-[26px] bg-lg-forest/60 ring-1 ring-white/10">
                  <div className="h-[210px]">
                    <HomeScene night marked viewBox={String(crop)} />
                  </div>
                  <div className="p-5">
                    <I className="h-9 w-9 text-lg-glow" />
                    <p className="mt-2 font-display text-[28px] font-extrabold leading-tight">{String(t)}</p>
                    <p className="mt-1 text-[22px] text-lg-ivory/70">{String(d)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5 — Simple & no power (2380–2900) */}
        <section className="relative px-16">
          <Title n={5}>
            Une installation simple. <Glow c="Sans branchement." />
          </Title>
          <div className="mt-6 flex items-center gap-8">
            <RollPhoto glow tail={false} className="w-[320px] shrink-0" />
            <div className="flex-1 space-y-4">
              {["1 · Coupez à la longueur voulue", "2 · Retirez la protection", "3 · Appuyez sur une surface propre et sèche"].map((s, i) => (
                <p key={s} className={`rounded-2xl px-6 py-4 text-[28px] font-bold ${i === 2 ? "bg-lg-glow text-lg-night" : "bg-white/[0.07]"}`}>{s}</p>
              ))}
              <div className="flex gap-4 pt-2">
                {[
                  [BatteryWarning, "Sans pile"],
                  [PlugZap, "Sans prise"],
                ].map(([Icon, t]) => {
                  const I = Icon as typeof PlugZap;
                  return (
                    <span key={String(t)} className="flex items-center gap-3 rounded-full bg-white/[0.07] px-6 py-3 text-[26px] font-bold">
                      <I className="h-8 w-8 text-lg-glow" /> {String(t)}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 6 — FAQ (2900–3360) */}
        <section className="relative px-16">
          <Title n={6}>
            Vous avez des questions ?
          </Title>
          <div className="mt-6 space-y-4">
            {[
              ["Ça marche pendant une coupure ?", "Oui. Il ne dépend pas de l'électricité : il restitue la lumière absorbée avant la coupure."],
              ["Combien de temps reste-t-il visible ?", "Ça dépend de la lumière reçue. La lueur est plus forte au début, puis diminue progressivement."],
              ["Sur quelles surfaces ?", "Propres, sèches et lisses : marches, interrupteurs, encadrements de portes, plinthes."],
            ].map(([q, a]) => (
              <div key={q} className="rounded-[22px] bg-white/[0.06] px-7 py-4 ring-1 ring-white/10">
                <p className="font-display text-[27px] font-extrabold text-lg-glow">{q}</p>
                <p className="text-[23px] leading-snug text-lg-ivory/80">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7 — Packs + final CTA (3360–3840) */}
        <section className="relative px-16">
          <Title n={7}>
            La prochaine fois que le courant sera coupé, <Glow c="gardez vos repères." />
          </Title>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {PACKS.map((p) => {
              const pr = priceOf(p);
              const rec = p.id === "maison";
              return (
                <div key={p.id} className={`relative rounded-[22px] px-5 pb-4 pt-6 text-center ${rec ? "bg-lg-forest ring-[3px] ring-lg-glow" : "bg-white/[0.06] ring-1 ring-white/15"}`}>
                  {p.badge && <span className={`absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1 text-[17px] font-bold ${rec ? "bg-lg-glow text-lg-night" : "bg-lg-ivory text-lg-night"}`}>{p.badge}</span>}
                  <p className="font-display text-[26px] font-extrabold">{p.name}</p>
                  <p className="text-[20px] text-lg-ivory/65">{p.rolls} rouleau{p.rolls > 1 ? "x" : ""}{p.discountPct ? ` · −${p.discountPct} %` : ""}</p>
                  <p className={`mt-1 font-display text-[32px] font-extrabold ${rec ? "text-lg-glow" : ""}`}>{fcfa(pr.total)}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-10">
            <OrderButton />
          </div>
        </section>

        <span className="absolute bottom-2 right-5 text-[14px] text-white/30">Visuels d'illustration</span>
      </div>
    </div>
  );
}
