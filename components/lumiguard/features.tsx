"use client";

import {
  BedDouble,
  Check,
  DoorOpen,
  Footprints,
  LayoutGrid,
  Minus,
  PlugZap,
  Scissors,
  Store,
  Sun,
  ToggleRight,
  Warehouse,
} from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/components/reveal";
import { verifiedSpecs } from "@/lib/lumiguard/product";
import { cn } from "@/lib/utils";

import { Eyebrow, SectionTitle } from "./primitives";
import { CROPS, HomeScene, RollArt } from "./scene";

/* SECTION 06 — Benefits */
const BENEFITS = [
  { Icon: ToggleRight, t: "Retrouvez vos interrupteurs", d: "Identifiez plus facilement leur emplacement sans chercher à tâtons." },
  { Icon: Footprints, t: "Repérez vos marches", d: "Marquez les contours de vos escaliers pour mieux les distinguer dans l'obscurité." },
  { Icon: DoorOpen, t: "Identifiez vos passages", d: "Créez des repères autour des endroits importants de votre maison." },
  { Icon: Scissors, t: "Une installation simple", d: "Coupez à la longueur voulue, retirez la protection, appuyez sur une surface propre et sèche." },
  { Icon: PlugZap, t: "Sans branchement électrique", d: "Ni pile, ni câble, ni prise : le ruban se recharge simplement à la lumière." },
  { Icon: LayoutGrid, t: "Plusieurs utilisations", d: "Adaptez vos repères aux surfaces compatibles de votre maison ou de votre commerce." },
];

export function BenefitsGrid() {
  return (
    <section id="avantages" className="bg-lg-ivory py-20 text-lg-night sm:py-28" aria-labelledby="bn-title">
      <div className="container">
        <SectionTitle id="bn-title" tone="light" eyebrow="Les avantages" title="Quand tout s'éteint, l'essentiel reste repérable." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ Icon, t, d }, i) => (
            <Reveal key={t} delay={i % 3}>
              <article className="group h-full rounded-[24px] bg-white p-6 ring-1 ring-black/[0.06] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(16,37,26,0.35)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lg-night text-lg-glow transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight">{t}</h3>
                <p className="mt-2 font-body text-[15px] leading-relaxed text-lg-night/65">{d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* SECTION 07 — How it works */
export function HowItWorks() {
  const steps = [
    { n: "01", t: "Installez", d: "Placez LumiGuard™ sur une surface propre, sèche et compatible, selon les instructions de pose.", v: <RollArt className="w-24" label="" /> },
    {
      n: "02",
      t: "Exposez à la lumière",
      d: "Laissez le matériau photoluminescent absorber la lumière du jour ou celle de vos lampes.",
      v: (
        <div className="relative">
          <Sun className="absolute -right-4 -top-5 h-9 w-9 text-amber-400" aria-hidden />
          <RollArt className="w-24" label="" />
        </div>
      ),
    },
    { n: "03", t: "Retrouvez vos repères", d: "Lorsque la lumière s'éteint, les zones marquées restent visibles pendant une durée variable.", v: <RollArt glow className="w-24" label="" />, dark: true },
  ];
  return (
    <section id="fonctionnement" className="bg-lg-ivory pb-20 text-lg-night sm:pb-28" aria-labelledby="hw-title">
      <div className="container">
        <SectionTitle id="hw-title" tone="light" eyebrow="Comment ça marche" title="Le jour, il capte la lumière. Dans le noir, il révèle vos repères." />
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i}>
              <div className={cn("flex h-full flex-col rounded-[24px] p-6 ring-1", s.dark ? "bg-lg-night text-lg-ivory ring-white/10" : "bg-white ring-black/[0.06]")}>
                <div className="flex h-28 items-center justify-center">{s.v}</div>
                <p className={cn("mt-4 font-display text-sm font-bold", s.dark ? "text-lg-glow" : "text-lg-forest")}>{s.n}</p>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight">{s.t}</h3>
                <p className={cn("mt-2 font-body text-[15px] leading-relaxed", s.dark ? "text-lg-ivory/70" : "text-lg-night/65")}>{s.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="mx-auto mt-6 max-w-3xl rounded-[20px] border border-lg-forest/15 bg-white/60 p-5 font-body text-[15px] leading-relaxed text-lg-night/75">
          <strong className="text-lg-night">À savoir.</strong> La lueur est la plus forte juste après l'extinction, puis elle
          diminue progressivement. Plus le ruban reçoit de lumière avant la coupure, plus vos repères restent visibles
          longtemps. LumiGuard™ est une aide au repérage : il n'éclaire pas une pièce et ne remplace ni une lampe, ni
          un éclairage de secours.
        </div>
      </div>
    </section>
  );
}

/* SECTION 08 — Use cases bento (tap / hover = coupure) */
const SCENE_USES = [
  { t: "Escaliers", d: "Repérez plus facilement le bord de vos marches.", crop: CROPS.stairs, span: "sm:col-span-2 sm:row-span-2", aspect: "aspect-[4/3] sm:aspect-auto sm:h-full" },
  { t: "Interrupteurs", d: "Retrouvez leur emplacement dans l'obscurité.", crop: CROPS.switch, span: "", aspect: "aspect-[4/3]" },
  { t: "Encadrements de portes", d: "Identifiez les passages importants.", crop: CROPS.door, span: "", aspect: "aspect-[4/3]" },
  { t: "Couloirs", d: "Créez des repères visuels le long des zones de circulation.", crop: CROPS.corridor, span: "sm:col-span-2", aspect: "aspect-[16/7]" },
];
const ICON_USES = [
  { t: "Chambres", d: "Marquez les endroits utiles pendant la nuit.", Icon: BedDouble },
  { t: "Garages", d: "Repérez les zones compatibles avec le produit.", Icon: Warehouse },
  { t: "Boutiques", d: "Identifiez certains endroits importants de votre espace commercial.", Icon: Store },
];

function SceneTile({ u }: { u: (typeof SCENE_USES)[number] }) {
  const [night, setNight] = useState(true);
  return (
    <button
      type="button"
      aria-pressed={night}
      aria-label={`${u.t} — ${night ? "voir à la lumière" : "voir pendant une coupure"}`}
      onClick={() => setNight((n) => !n)}
      onMouseEnter={() => setNight(false)}
      onMouseLeave={() => setNight(true)}
      className={cn("group relative overflow-hidden rounded-[24px] text-left ring-1 ring-white/10", u.span)}
    >
      <div className={u.aspect}>
        <HomeScene night={night} marked viewBox={u.crop} label={u.t} />
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 pt-14">
        <h3 className="font-display text-lg font-bold text-lg-ivory">{u.t}</h3>
        <p className="mt-1 font-body text-sm text-lg-ivory/75">{u.d}</p>
      </div>
      <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-body text-[11px] font-semibold text-lg-ivory/85 backdrop-blur">
        {night ? "Coupure" : "Jour"}
      </span>
    </button>
  );
}

export function UseCaseBentoGrid() {
  return (
    <section className="bg-lg-night py-20 text-lg-ivory sm:py-28" aria-labelledby="uc-title">
      <div className="container">
        <SectionTitle
          id="uc-title"
          eyebrow="Utilisations"
          title="Un rouleau. Plusieurs façons de garder vos repères."
          sub="Touchez une image pour passer du jour à la coupure."
        />
        <div className="mt-12 grid auto-rows-auto gap-4 sm:grid-cols-4">
          {SCENE_USES.map((u) => (
            <SceneTile key={u.t} u={u} />
          ))}
          <div className="grid gap-4 sm:col-span-2 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-3">
            {ICON_USES.map(({ t, d, Icon }) => (
              <div key={t} className="rounded-[24px] bg-lg-forest/60 p-5 ring-1 ring-white/[0.07]">
                <Icon className="h-6 w-6 text-lg-glow" aria-hidden />
                <h3 className="mt-3 font-display text-lg font-bold">{t}</h3>
                <p className="mt-1 font-body text-sm text-lg-ivory/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* SECTION 09 — Technology & features */
export function ProductTechnology() {
  const specs = verifiedSpecs();
  return (
    <section className="relative overflow-hidden bg-lg-forest py-20 text-lg-ivory sm:py-28" aria-labelledby="tc-title">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          {/* macro texture of the pigment layer */}
          <div
            className="relative aspect-square overflow-hidden rounded-[32px] bg-lg-night ring-1 ring-white/10"
            role="img"
            aria-label="Vue rapprochée du pigment photoluminescent"
          >
            <div
              className="absolute inset-0 opacity-80"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(184,255,101,0.55) 1px, transparent 1.6px), radial-gradient(rgba(184,255,101,0.25) 1px, transparent 1.4px)",
                backgroundSize: "14px 14px, 9px 9px",
                backgroundPosition: "0 0, 4px 6px",
              }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_20%,#080D0B_75%)]" />
            <RollArt glow className="absolute left-1/2 top-1/2 w-2/3 -translate-x-1/2 -translate-y-1/2" label="" />
            <span className="absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-1.5 font-body text-xs text-lg-ivory/80">Pigment photoluminescent</span>
          </div>
        </div>
        <div>
          <Eyebrow>Le produit</Eyebrow>
          <h2 id="tc-title" className="mt-3 font-display text-[2rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            Une idée simple, pensée pour votre quotidien.
          </h2>
          <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {specs.map((s) => (
              <div key={s.key} className="grid grid-cols-[140px_1fr] gap-4 py-4 font-body text-[15px] sm:grid-cols-[180px_1fr]">
                <dt className="text-lg-ivory/55">{s.label}</dt>
                <dd className="font-medium text-lg-ivory">{s.value}</dd>
              </div>
            ))}
          </dl>
          {/* decay — qualitative, no invented numbers */}
          <div className="mt-8">
            <p className="font-body text-sm font-semibold text-lg-ivory/80">Intensité de la lueur après l'extinction</p>
            <div className="mt-3 h-3 rounded-full bg-gradient-to-r from-lg-glow via-lg-glow/40 to-transparent ring-1 ring-white/10" aria-hidden />
            <div className="mt-2 flex justify-between font-body text-xs text-lg-ivory/50">
              <span>Extinction</span>
              <span>Diminue progressivement</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* SECTION 10 — Comparison */
const ROWS: [string, string, string][] = [
  ["Visible à la lumière", "Oui", "Oui, teinte claire discrète"],
  ["Visible dans le noir", "Non", "Oui, durée variable"],
  ["Pose", "Adhésive", "Adhésive, se découpe aux ciseaux"],
  ["Usage", "Marquage en journée", "Repères le jour et pendant les coupures"],
  ["Électricité", "Aucune", "Aucune — se recharge à la lumière"],
  ["Limite", "Invisible sans lumière", "Doit avoir reçu de la lumière ; la lueur décroît"],
];

export function ComparisonTable() {
  return (
    <section className="bg-lg-ivory py-20 text-lg-night sm:py-28" aria-labelledby="cp-title">
      <div className="container">
        <SectionTitle id="cp-title" tone="light" eyebrow="Comparaison" title="Tous les rubans ne se ressemblent pas." />
        <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-[24px] bg-white ring-1 ring-black/[0.06]">
          <table className="w-full table-fixed text-left font-body text-[14px] sm:text-[15px]">
            <caption className="sr-only">Ruban adhésif ordinaire comparé à LumiGuard™</caption>
            <thead>
              <tr className="border-b border-black/[0.06]">
                <th scope="col" className="w-[34%] p-4 font-semibold text-lg-night/50 sm:p-5"><span className="sr-only">Critère</span></th>
                <th scope="col" className="p-4 font-display font-bold sm:p-5">Ruban ordinaire</th>
                <th scope="col" className="bg-lg-night p-4 font-display font-bold text-lg-glow sm:p-5">LumiGuard™</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([k, a, b], i) => (
                <tr key={k} className={i < ROWS.length - 1 ? "border-b border-black/[0.06]" : ""}>
                  <th scope="row" className="p-4 font-medium text-lg-night/60 sm:p-5">{k}</th>
                  <td className="p-4 sm:p-5">
                    <span className="inline-flex items-start gap-2">
                      {a === "Non" ? <Minus className="mt-0.5 h-4 w-4 shrink-0 text-lg-night/40" aria-hidden /> : null}
                      {a}
                    </span>
                  </td>
                  <td className="bg-lg-night/[0.03] p-4 font-medium sm:p-5">
                    <span className="inline-flex items-start gap-2">
                      {k !== "Limite" && <Check className="mt-0.5 h-4 w-4 shrink-0 text-lg-forest" aria-hidden />}
                      {b}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
