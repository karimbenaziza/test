"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { Reveal } from "@/components/reveal";

import { BeforeAfterSlider } from "./before-after-slider";
import { Cta, Eyebrow, SectionTitle } from "./primitives";
import { CROPS, HomeScene, RollArt } from "./scene";

/* SECTION 03 — Problem recognition */
const PROBLEMS = [
  { q: "Où est l'interrupteur ?", crop: CROPS.switch },
  { q: "Où commence la prochaine marche ?", crop: CROPS.stairs },
  { q: "Où se trouve le passage ?", crop: CROPS.door },
];

export function ProblemSection() {
  return (
    <section className="bg-lg-night py-20 text-lg-ivory sm:py-28" aria-labelledby="pb-title">
      <div className="container">
        <SectionTitle id="pb-title" eyebrow="Le problème" title="Il suffit que le courant soit coupé…" />
        <div className="mx-auto mt-6 max-w-2xl space-y-3 text-center font-body text-[17px] leading-relaxed text-lg-ivory/70">
          <p>
            Vous cherchez l'interrupteur à tâtons. Vous avancez avec précaution dans le couloir. Vous essayez de
            distinguer les marches de l'escalier.
          </p>
          <p>Des gestes habituellement simples deviennent moins évidents dans le noir.</p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {PROBLEMS.map((p, i) => (
            <Reveal key={p.q} delay={i}>
              <figure className="overflow-hidden rounded-[24px] bg-[#0B110E] ring-1 ring-white/[0.07]">
                <div className="aspect-[4/3]">
                  <HomeScene night marked={false} viewBox={p.crop} label={p.q} />
                </div>
                <figcaption className="px-5 py-4 font-display text-lg font-bold tracking-tight">{p.q}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-xl text-center font-display text-2xl font-extrabold leading-tight tracking-tight text-balance sm:text-3xl">
          Et si vos repères restaient visibles, <span className="text-lg-glow">même sans électricité ?</span>
        </p>
      </div>
    </section>
  );
}

/* SECTION 04 — Product reveal (glow grows with scroll) */
export function ProductReveal() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const glow = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-14, -4]);

  return (
    <section ref={ref} id="produit" className="relative overflow-hidden bg-gradient-to-b from-lg-night via-lg-forest to-lg-night py-20 text-lg-ivory sm:py-28">
      <div className="container grid items-center gap-10 lg:grid-cols-2">
        <motion.div style={{ scale, rotate }} className="relative mx-auto w-[260px] sm:w-[360px]">
          <RollArt className="w-full" label="Rouleau LumiGuard™ à la lumière du jour" />
          <motion.div style={{ opacity: glow }} className="absolute inset-0">
            <RollArt glow className="w-full" label="" />
          </motion.div>
        </motion.div>
        <div>
          <Eyebrow>La solution</Eyebrow>
          <h2 className="mt-3 font-display text-5xl font-extrabold tracking-[-0.035em] sm:text-6xl">Voici LumiGuard™.</h2>
          <p className="mt-5 font-display text-xl font-semibold leading-snug text-lg-ivory/90 sm:text-2xl">
            Le ruban photoluminescent qui vous aide à retrouver les endroits essentiels de votre maison dans
            l'obscurité.
          </p>
          <p className="mt-4 max-w-lg font-body text-[17px] leading-relaxed text-lg-ivory/70">
            Marquez les surfaces importantes de votre quotidien et créez des repères visuels lorsque la lumière
            disparaît.
          </p>
          <Cta href="#avantages" className="mt-8" variant="ghost">
            Découvrir LumiGuard™
          </Cta>
        </div>
      </div>
    </section>
  );
}

/* SECTION 05 — Interactive before / after */
export function BeforeAfterSection() {
  return (
    <section className="bg-lg-night py-20 text-lg-ivory sm:py-28" aria-labelledby="ba-title">
      <div className="container">
        <SectionTitle
          id="ba-title"
          eyebrow="Avant / après"
          title="Même maison. Même coupure. Des repères en plus."
          sub="Faites glisser le curseur et découvrez la différence entre une surface ordinaire et une surface équipée de LumiGuard™."
        />
        <Reveal className="mt-12">
          <BeforeAfterSlider className="mx-auto aspect-[4/5] max-w-5xl sm:aspect-[16/9]" viewBox={CROPS.hero} />
        </Reveal>
        <p className="mt-4 text-center font-body text-xs text-lg-ivory/45">
          Illustration : même pièce, même angle, même obscurité. Seul le ruban change.
        </p>
      </div>
    </section>
  );
}
