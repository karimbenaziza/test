"use client";

import { ChevronLeft, ChevronRight, ShieldCheck, Truck } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { PRODUCT, STORE } from "@/lib/lumiguard/product";
import { fcfa, PACKS, priceOf, STARTING_PRICE } from "@/lib/lumiguard/pricing";
import { checkoutHref, track } from "@/lib/lumiguard/track";
import { cn } from "@/lib/utils";

import { usePack } from "./pack-context";
import { Cta, RollStack, SectionTitle } from "./primitives";
import { CROPS, HomeScene, RollArt } from "./scene";

/* ——— Swipeable gallery ——— */
const SLIDES = [
  { k: "roll-day", label: "Le rouleau LumiGuard™ à la lumière", node: <div className="flex h-full items-center justify-center bg-[#EFEDE4]"><RollArt className="w-3/5" label="" /></div> },
  { k: "roll-night", label: "Le même rouleau dans le noir", node: <div className="flex h-full items-center justify-center bg-lg-night"><RollArt glow className="w-3/5" label="" /></div> },
  { k: "stairs", label: "Bords de marches marqués, pendant une coupure", node: <HomeScene night marked viewBox={CROPS.stairs} /> },
  { k: "switch", label: "Contour d'interrupteur repérable", node: <HomeScene night marked viewBox={CROPS.switch} /> },
  { k: "door", label: "Encadrement de porte marqué", node: <HomeScene night marked viewBox={CROPS.door} /> },
];

export function ProductGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const reported = useRef(false);

  const go = (n: number) => {
    const el = ref.current;
    if (!el) return;
    const next = Math.max(0, Math.min(SLIDES.length - 1, n));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={ref}
        onScroll={(e) => {
          const el = e.currentTarget;
          const n = Math.round(el.scrollLeft / el.clientWidth);
          if (n !== i) {
            setI(n);
            if (!reported.current) {
              reported.current = true;
              track("gallery_interaction");
            }
          }
        }}
        className="lg-noscroll flex aspect-square snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-[28px] ring-1 ring-black/[0.06]"
        role="region"
        aria-roledescription="carrousel"
        aria-label="Galerie LumiGuard™"
        tabIndex={0}
      >
        {SLIDES.map((s, n) => (
          <figure key={s.k} className="relative h-full w-full shrink-0 snap-center" aria-label={`${n + 1} sur ${SLIDES.length} : ${s.label}`}>
            {s.node}
            <figcaption className="absolute bottom-3 left-3 right-3 rounded-full bg-black/55 px-3 py-1.5 text-center font-body text-xs text-lg-ivory backdrop-blur">
              {s.label}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex gap-1.5" aria-hidden>
          {SLIDES.map((s, n) => (
            <span key={s.k} className={cn("h-1.5 rounded-full transition-all", n === i ? "w-6 bg-lg-night" : "w-1.5 bg-lg-night/25")} />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Image précédente" className="flex h-10 w-10 items-center justify-center rounded-full bg-white ring-1 ring-black/10 disabled:opacity-40">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(i + 1)} disabled={i === SLIDES.length - 1} aria-label="Image suivante" className="flex h-10 w-10 items-center justify-center rounded-full bg-white ring-1 ring-black/10 disabled:opacity-40">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <p className="mt-2 font-body text-[11px] text-lg-night/45">Visuels d'illustration. La lueur réelle dépend de la lumière reçue.</p>
    </div>
  );
}

/* ——— Bundle selector (radio group of whole-card options) ——— */
export function BundleSelector() {
  const { pack, select } = usePack();
  return (
    <div role="radiogroup" aria-label="Choisissez votre pack" className="space-y-3">
      {PACKS.map((p) => {
        const pr = priceOf(p);
        const on = p.id === pack.id;
        return (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={on}
            data-testid={`pack-${p.id}`}
            onClick={() => select(p.id, "offer")}
            className={cn(
              "relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 rounded-[22px] border-2 bg-white p-4 text-left transition-all duration-200 sm:gap-4",
              on ? "border-lg-night shadow-[0_18px_40px_-24px_rgba(8,13,11,0.55)]" : "border-black/[0.08] hover:border-black/25"
            )}
          >
            {p.badge && (
              <span className={cn("absolute -top-3 right-4 rounded-full px-3 py-1 font-body text-[11px] font-bold", p.id === "maison" ? "bg-lg-glow text-lg-night" : "bg-lg-night text-lg-glow")}>
                {p.badge}
              </span>
            )}
            <span className={cn("flex h-5 w-5 items-center justify-center rounded-full border-2", on ? "border-lg-night" : "border-black/25")} aria-hidden>
              {on && <span className="h-2.5 w-2.5 rounded-full bg-lg-night" />}
            </span>
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-x-2">
                <span className="font-display text-[17px] font-extrabold tracking-tight">{p.name}</span>
                <span className="font-body text-sm text-lg-night/55">
                  {p.rolls} rouleau{p.rolls > 1 ? "x" : ""}
                </span>
              </span>
              <span className="mt-0.5 block font-body text-[13px] leading-snug text-lg-night/60">{p.pitch}</span>
              {p.discountPct > 0 && (
                <span className="mt-1.5 inline-block rounded-full bg-lg-forest/10 px-2 py-0.5 font-body text-[12px] font-semibold text-lg-forest">
                  Économisez {fcfa(pr.savings)} — {p.discountPct} %
                </span>
              )}
            </span>
            <span className="text-right">
              <RollStack n={p.rolls} size="sm" />
              <span className="mt-1 block font-display text-[17px] font-extrabold" data-testid={`price-${p.id}`}>{fcfa(pr.total)}</span>
              {p.discountPct > 0 && <s className="block font-body text-xs text-lg-night/45">{fcfa(pr.regular)}</s>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ——— SECTION 11 — Offer + purchase panel ——— */
export function OfferSection() {
  const { pack, price } = usePack();
  const [href, setHref] = useState<string>(PRODUCT.checkoutUrl);
  useEffect(() => setHref(checkoutHref(PRODUCT.checkoutUrl, pack.rolls)), [pack.rolls]);

  return (
    <section id="commander" className="scroll-mt-4 bg-[#FBFBF7] py-20 text-lg-night sm:py-28" aria-labelledby="of-title">
      <div className="container">
        <SectionTitle
          id="of-title"
          tone="light"
          eyebrow="L'offre"
          title="Plus de repères. Plus d'économies."
          sub="Choisissez le pack adapté à votre maison et profitez jusqu'à 20 % de réduction."
        />

        <div className="mx-auto mt-12 grid max-w-6xl gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div className="lg:sticky lg:top-6 lg:self-start">
            <ProductGallery />
          </div>

          <div>
            <h3 className="font-display text-3xl font-extrabold tracking-tight">{PRODUCT.name}</h3>
            <p className="mt-1 font-body text-[15px] text-lg-night/65">
              Ruban photoluminescent pour marquer vos marches, interrupteurs et passages. {PRODUCT.promise}
            </p>

            <div className="mt-6">
              <BundleSelector />
            </div>

            {/* Order summary */}
            <div className="mt-6 rounded-[22px] bg-lg-night p-5 text-lg-ivory sm:p-6" id="order-summary-anchor" aria-live="polite" data-testid="order-summary">
              <p className="font-display text-lg font-bold">Votre commande</p>
              <dl className="mt-3 space-y-2 font-body text-[14.5px]">
                <Row k="Produit" v={PRODUCT.name} />
                <Row k="Pack sélectionné" v={pack.name} />
                <Row k="Nombre de rouleaux" v={String(pack.rolls)} testid="sum-rolls" />
                <Row k="Sous-total" v={fcfa(price.regular)} />
                <Row k="Réduction" v={price.savings > 0 ? `− ${fcfa(price.savings)}` : "—"} testid="sum-savings" />
                <Row k="Frais de livraison" v={STORE.deliveryFeeLabel ?? "Affichés dans le formulaire"} />
              </dl>
              <div className="mt-4 flex items-end justify-between border-t border-white/15 pt-4">
                <span className="font-body text-sm text-lg-ivory/70">
                  Montant total à payer
                  {!STORE.freeDelivery && <span className="block text-[11px] text-lg-ivory/45">hors frais de livraison</span>}
                </span>
                <span className="whitespace-nowrap font-display text-[26px] font-extrabold tracking-tight text-lg-glow sm:text-3xl" data-testid="sum-total">
                  {fcfa(price.total)}
                </span>
              </div>
              {pack.rolls > 1 && (
                <p className="mt-1 text-right font-body text-xs text-lg-ivory/50">soit {fcfa(price.perRoll)} par rouleau</p>
              )}
              <Cta
                href={href}
                data-testid="checkout-cta"
                onClick={() => track("initiate_checkout", { pack: pack.id, rolls: pack.rolls, value: price.total })}
                className="mt-5 w-full"
              >
                Commander maintenant
              </Cta>
              <ul className="mt-4 space-y-2 font-body text-[13px] text-lg-ivory/70">
                {STORE.cashOnDelivery && (
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-lg-glow" aria-hidden /> Payez à la livraison.
                  </li>
                )}
                <li className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-lg-glow" aria-hidden /> Il suffit de votre nom, de votre téléphone et de votre adresse.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ k, v, testid }: { k: string; v: string; testid?: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-lg-ivory/60">{k}</dt>
      <dd className="text-right font-medium" data-testid={testid}>{v}</dd>
    </div>
  );
}

/* ——— Sticky mobile CTA ——— */
export function StickyMobileCTA() {
  const { pack, price, chosen } = usePack();
  const [show, setShow] = useState(false);
  const [href, setHref] = useState<string>(PRODUCT.checkoutUrl);
  useEffect(() => setHref(checkoutHref(PRODUCT.checkoutUrl, pack.rolls)), [pack.rolls]);

  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    const offer = document.getElementById("order-summary-anchor");
    let heroGone = false;
    let offerIn = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroGone = !e.isIntersecting && e.boundingClientRect.top < 0;
        if (e.target === offer) offerIn = e.isIntersecting;
      }
      setShow(heroGone && !offerIn);
    });
    if (hero) io.observe(hero);
    if (offer) io.observe(offer);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-lg-night/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 lg:hidden",
        show ? "translate-y-0" : "translate-y-full"
      )}
      aria-hidden={!show}
      data-testid="sticky-cta"
    >
      {chosen ? (
        <a
          href={href}
          tabIndex={show ? 0 : -1}
          onClick={() => track("initiate_checkout", { pack: pack.id, rolls: pack.rolls, value: price.total, source: "sticky" })}
          className="flex min-h-[56px] items-center justify-between gap-3 rounded-full bg-lg-glow py-2 pl-6 pr-5 font-body text-lg-night"
        >
          <span className="leading-tight">
            <span className="block text-[11.5px] font-medium opacity-70">
              {pack.name} · {pack.rolls} rouleau{pack.rolls > 1 ? "x" : ""}
            </span>
            <span className="block whitespace-nowrap font-display text-[17px] font-extrabold">{fcfa(price.total)}</span>
          </span>
          <span className="whitespace-nowrap text-[15px] font-semibold">Commander →</span>
        </a>
      ) : (
        <a
          href="#commander"
          tabIndex={show ? 0 : -1}
          onClick={() => track("hero_cta_click", { cta: "sticky" })}
          className="flex min-h-[52px] items-center justify-center rounded-full bg-lg-glow px-5 font-body text-[15px] font-semibold text-lg-night"
        >
          Dès {fcfa(STARTING_PRICE)} — Commander maintenant
        </a>
      )}
    </div>
  );
}
