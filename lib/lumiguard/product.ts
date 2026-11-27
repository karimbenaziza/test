/**
 * LumiGuard™ — single source of truth for the landing page.
 *
 * Everything customer-facing that depends on the product, the store or the
 * offer lives here, so a future Little Dakar launch only swaps this file.
 *
 * RULE: a spec with `verified: false` is never rendered as a claim. Flip it to
 * `true` only once the value has been checked on the supplier listing or on a
 * physical sample (see LUMIGUARD.md, "Specs to verify").
 */

export const STORE = {
  name: "Little Dakar",
  url: "https://littledakar.com",
  storeId: "cmw8eyooi03gx7rw06rroofsk",
  currency: "XAF",
  currencyLabel: "FCFA",
  locale: "fr-FR",
  targetCountry: "GA", // Gabon — primary market
  /** Confirmed on the eComPRO product: cash_on_delivery = true. */
  cashOnDelivery: true,
  /** Store setting is empty (get_store → whatsapp: null). Card hidden while null. */
  whatsapp: null as string | null,
  /**
   * No delivery rate is configured on the store yet (get_store → delivery_rates: []).
   * Fees are shown by the eComPRO order form before confirmation; we never
   * promise free delivery or a delay here.
   */
  deliveryFeeLabel: null as string | null,
} as const;

export const PRODUCT = {
  name: "LumiGuard™",
  promise: "Vos repères, même dans le noir.",
  category: "Ruban adhésif photoluminescent",
  ecomproProductId: "cmwzhy9p4013vd8fk3omrw2w1",
  /** Native eComPRO product page — the real cash-on-delivery order form lives there. */
  checkoutUrl:
    "https://littledakar.com/products/lumiguard-vos-reperes-meme-dans-le-noir",
  supplierUrl:
    "https://www.alibaba.com/product-detail/6-8-Hours-Lasting-Lighting-Multiple_1600433995845.html",
} as const;

export type Spec = {
  key: string;
  label: string;
  value: string;
  verified: boolean;
  note?: string;
};

/**
 * Verified = true only for what follows from the product category itself
 * (any photoluminescent tape) — not from the supplier listing, which was
 * unreadable (captcha) when this page was built.
 */
export const SPECS: Spec[] = [
  { key: "type", label: "Type", value: "Ruban adhésif photoluminescent", verified: true },
  { key: "power", label: "Alimentation", value: "Aucune — se recharge à la lumière", verified: true },
  { key: "cut", label: "Découpe", value: "Aux ciseaux, à la longueur voulue", verified: true },
  {
    key: "glow",
    label: "Dans le noir",
    value: "Lueur plus intense juste après l'extinction, puis décroissante",
    verified: true,
  },
  {
    key: "limits",
    label: "À savoir",
    value: "Aide au repérage visuel — n'éclaire pas une pièce",
    verified: true,
  },
  // ——— To verify on the supplier listing / a physical sample before rendering ———
  { key: "duration", label: "Durée de visibilité", value: "6 à 8 h (annonce fournisseur)", verified: false, note: "Supplier title only. Needs test conditions + progressive decay." },
  { key: "width", label: "Largeur", value: "", verified: false },
  { key: "length", label: "Longueur du rouleau", value: "", verified: false },
  { key: "material", label: "Matériau", value: "PET + pigment photoluminescent", verified: false, note: "From an unconfirmed showroom title." },
  { key: "color", label: "Couleur de la lueur", value: "Vert-bleu", verified: false },
  { key: "water", label: "Résistance à l'eau", value: "Résistant à l'eau", verified: false },
];

export const verifiedSpecs = () => SPECS.filter((s) => s.verified);
export const isVerified = (key: string) => SPECS.some((s) => s.key === key && s.verified);

export const ANNOUNCEMENTS = [
  "Jusqu'à 20 % de réduction sur nos packs.",
  ...(STORE.cashOnDelivery ? ["Commandez maintenant, payez à la livraison."] : []),
  "Vos repères, même quand le courant est coupé.",
];

export const HERO = {
  headline: "Le courant est coupé ? Gardez vos repères.",
  subheadline:
    "Vos escaliers, vos interrupteurs, vos zones de passage. Marquez les endroits essentiels de votre maison pour mieux les retrouver dans le noir.",
  primaryCta: "Commander maintenant",
  secondaryCta: "Voir comment ça fonctionne",
  reassurance: "Commandez maintenant, payez à la livraison.",
} as const;

export type FaqItem = { q: string; a: string; requires?: string };

/** Items with `requires` render only when that spec is verified. */
export const FAQ: FaqItem[] = [
  {
    q: "Comment fonctionne LumiGuard™ ?",
    a: "Le ruban contient un pigment photoluminescent : il absorbe la lumière (soleil ou lampes de la maison), puis la restitue doucement dans le noir. Les endroits marqués restent ainsi repérables.",
  },
  {
    q: "Combien de temps reste-t-il visible dans le noir ?",
    a: "Cela dépend de la lumière reçue avant la coupure et de sa durée. La lueur est la plus forte juste après l'extinction, puis elle diminue progressivement. Plus le ruban a été bien exposé, plus il reste repérable longtemps.",
  },
  {
    q: "Est-ce qu'il fonctionne pendant une coupure de courant ?",
    a: "Oui. LumiGuard™ ne dépend pas de l'électricité : il restitue la lumière qu'il a absorbée avant la coupure.",
  },
  {
    q: "Faut-il utiliser des piles ou le brancher ?",
    a: "Non. Pas de pile, pas de câble, pas de prise. Il se recharge simplement à la lumière.",
  },
  {
    q: "Combien de temps faut-il l'exposer à la lumière ?",
    a: "Une exposition à la lumière du jour ou à un bon éclairage pendant la journée suffit à le recharger. Une lumière forte et une exposition plus longue donnent une lueur plus nette le soir.",
  },
  {
    q: "Sur quelles surfaces peut-on l'installer ?",
    a: "Sur des surfaces propres, sèches et lisses : bord des marches, contour d'interrupteur, encadrement de porte, plinthe. Évitez les surfaces poussiéreuses, grasses, humides ou très rugueuses.",
  },
  {
    q: "Peut-on le découper ?",
    a: "Oui, aux ciseaux, à la longueur dont vous avez besoin.",
  },
  {
    q: "Est-il résistant à l'eau ?",
    a: "Oui, il résiste aux projections d'eau.",
    requires: "water",
  },
  {
    q: "Peut-on l'utiliser à l'extérieur ?",
    a: "Nous le recommandons pour un usage intérieur : escaliers, couloirs, chambres, garages et boutiques couverts.",
  },
  {
    q: "Quelles sont les dimensions d'un rouleau ?",
    a: "",
    requires: "length",
  },
  {
    q: "Quel pack choisir ?",
    a: "Le Pack Découverte pour équiper un premier escalier ou quelques interrupteurs. Le Pack Maison pour plusieurs endroits de la maison. Le Pack Complet pour plusieurs pièces, plusieurs étages ou un commerce — c'est le meilleur prix par rouleau.",
  },
  {
    q: "Comment passer commande ?",
    a: "Choisissez votre pack, cliquez sur « Commander maintenant », puis renseignez votre nom, votre téléphone et votre adresse dans le formulaire. C'est tout.",
  },
  {
    q: "Puis-je payer à la livraison ?",
    a: "Oui. Vous réglez votre commande au moment où vous la recevez.",
  },
  {
    q: "Quels sont les délais et frais de livraison ?",
    a: "Les frais de livraison s'affichent dans le formulaire de commande, avant que vous ne confirmiez. Notre équipe vous contacte pour convenir de la livraison.",
  },
];

export const visibleFaq = () =>
  FAQ.filter((f) => !f.requires || isVerified(f.requires)).filter((f) => f.a.length > 0);

export const SEO = {
  title: "LumiGuard™ – Ruban photoluminescent | Little Dakar Gabon",
  description:
    "Le courant est coupé ? Gardez vos repères avec LumiGuard™. Marquez vos escaliers, interrupteurs et passages. À partir de 22 900 FCFA.",
  path: "/lumiguard",
  ogImage: "/lumiguard/og.png",
} as const;
