"use client";

import { ClipboardCheck, HandCoins, MessageCircle, Truck } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PRODUCT, STORE, visibleFaq } from "@/lib/lumiguard/product";
import { fcfa, STARTING_PRICE } from "@/lib/lumiguard/pricing";
import { track } from "@/lib/lumiguard/track";

import { Cta, SectionTitle } from "./primitives";
import { CROPS, HomeScene } from "./scene";

/* SECTION 12 — Demonstration (no testimonials: none verified yet) */
const STAGES = [
  { t: "Juste après l'extinction", i: 1 },
  { t: "Un peu plus tard", i: 0.65 },
  { t: "Plus tard dans la nuit", i: 0.35 },
];

export function Demonstration() {
  return (
    <section className="bg-lg-night py-20 text-lg-ivory sm:py-28" aria-labelledby="dm-title">
      <div className="container">
        <SectionTitle
          id="dm-title"
          eyebrow="Démonstration"
          title="La différence se voit quand la lumière s'éteint."
          sub="Une démonstration honnête : la lueur est la plus nette au moment de la coupure, puis elle s'atténue progressivement."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {STAGES.map((s, n) => (
            <Reveal key={s.t} delay={n}>
              <figure className="overflow-hidden rounded-[24px] ring-1 ring-white/10">
                <div className="aspect-[4/3]">
                  <HomeScene night marked intensity={s.i} viewBox={CROPS.stairs} label={`Escalier marqué — ${s.t}`} />
                </div>
                <figcaption className="bg-[#0B110E] px-5 py-4 font-body text-sm font-semibold">{s.t}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* SECTION 13 — Trust (only confirmed store settings) */
export function TrustSection() {
  const cards = [
    STORE.cashOnDelivery && { Icon: HandCoins, t: "Paiement à la livraison", d: "Réglez votre commande lorsque vous la recevez." },
    { Icon: Truck, t: STORE.freeDelivery ? "Livraison offerte" : "Livraison", d: STORE.freeDelivery ? "Aucun frais de livraison à payer." : "Les frais de livraison s'affichent dans le formulaire, avant que vous ne confirmiez." },
    STORE.whatsapp && { Icon: MessageCircle, t: "Assistance WhatsApp", d: "Notre équipe vous accompagne pour vos questions.", href: `https://wa.me/${STORE.whatsapp.replace(/\D/g, "")}` },
    { Icon: ClipboardCheck, t: "Commande simple", d: "Choisissez votre pack et renseignez vos informations." },
  ].filter(Boolean) as { Icon: typeof Truck; t: string; d: string; href?: string }[];

  return (
    <section className="bg-lg-ivory py-20 text-lg-night sm:py-28" aria-labelledby="tr-title">
      <div className="container">
        <SectionTitle id="tr-title" tone="light" eyebrow="Confiance" title="Commandez en toute simplicité." />
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-3">
          {cards.map(({ Icon, t, d, href }) => {
            const body = (
              <>
                <Icon className="h-7 w-7 text-lg-forest" aria-hidden />
                <h3 className="mt-4 font-display text-lg font-bold">{t}</h3>
                <p className="mt-1.5 font-body text-[15px] leading-relaxed text-lg-night/65">{d}</p>
              </>
            );
            return href ? (
              <a key={t} href={href} onClick={() => track("whatsapp_click")} className="rounded-[24px] bg-white p-6 ring-1 ring-black/[0.06]">
                {body}
              </a>
            ) : (
              <div key={t} className="rounded-[24px] bg-white p-6 ring-1 ring-black/[0.06]">
                {body}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* SECTION 14 — FAQ */
export function Faq() {
  const items = visibleFaq();
  return (
    <section className="bg-lg-ivory pb-20 text-lg-night sm:pb-28" aria-labelledby="fq-title">
      <div className="container max-w-3xl">
        <SectionTitle id="fq-title" tone="light" eyebrow="FAQ" title="Vous avez des questions ?" />
        <Accordion
          type="single"
          collapsible
          className="mt-10 space-y-3"
          onValueChange={(v) => v && track("faq_open", { q: v })}
        >
          {items.map((f, n) => (
            <AccordionItem key={f.q} value={`q${n + 1}`} className="bg-white">
              <AccordionTrigger className="text-left font-display text-[16px] font-bold">{f.q}</AccordionTrigger>
              <AccordionContent className="font-body text-[15px] leading-relaxed text-lg-night/70">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* SECTION 15 — Final emotional CTA */
export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-lg-night text-lg-ivory" aria-labelledby="fc-title">
      <div className="absolute inset-0 opacity-70" aria-hidden>
        <HomeScene night marked viewBox={CROPS.hero} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-lg-night via-lg-night/75 to-lg-night" aria-hidden />
      <div className="container relative py-24 text-center sm:py-36">
        <h2 id="fc-title" className="mx-auto max-w-3xl font-display text-[2.2rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance sm:text-6xl">
          La prochaine fois que le courant sera coupé, <span className="text-lg-glow">gardez vos repères.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl font-body text-[17px] leading-relaxed text-lg-ivory/75">
          Vos interrupteurs, vos marches, vos passages : rendez les endroits essentiels de votre maison plus faciles à
          identifier dans l'obscurité.
        </p>
        <p className="mt-6 font-body text-sm text-lg-ivory/60">
          À partir de <strong className="font-display text-2xl font-extrabold text-lg-ivory">{fcfa(STARTING_PRICE)}</strong> · jusqu'à 20 % de réduction avec nos packs
        </p>
        <Cta href="#commander" className="mt-7" onClick={() => track("hero_cta_click", { cta: "final" })}>
          Commander maintenant
        </Cta>
        {STORE.cashOnDelivery && <p className="mt-4 font-body text-sm text-lg-ivory/65">Commandez maintenant, payez à la livraison.</p>}
      </div>
    </section>
  );
}

/* SECTION 16 — Footer (store has no legal pages yet — none are invented) */
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-lg-night pb-28 pt-12 text-lg-ivory/60 lg:pb-12">
      <div className="container flex flex-col items-start justify-between gap-6 font-body text-sm sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-lg font-extrabold text-lg-ivory">{STORE.name}</p>
          <p className="mt-1">{PRODUCT.name} — {PRODUCT.promise}</p>
        </div>
        <nav aria-label="Liens" className="flex flex-wrap gap-x-6 gap-y-2">
          <a className="hover:text-lg-ivory" href={STORE.url}>Boutique Little Dakar</a>
          <a className="hover:text-lg-ivory" href={PRODUCT.checkoutUrl}>Fiche produit</a>
          {STORE.cashOnDelivery && <span>Paiement à la livraison</span>}
        </nav>
        <p>© {new Date().getFullYear()} {STORE.name}</p>
      </div>
    </footer>
  );
}
