/**
 * Approved LumiGuard™ offer. Discounts apply to the WHOLE undiscounted pack
 * total, never only to the extra rolls. All amounts are integer XAF.
 *
 * The eComPRO checkout is authoritative: these numbers drive display only and
 * must match the Quantity Offers tiers configured on the product
 * (qty 1 → none, qty 2 → 15 %, qty 3 → 20 %).
 */

export const UNIT_PRICE = 22_900;

export type PackId = "decouverte" | "maison" | "complet";

export type Pack = {
  id: PackId;
  name: string;
  rolls: number;
  discountPct: number;
  pitch: string;
  badge?: string;
};

export const PACKS: Pack[] = [
  {
    id: "decouverte",
    name: "Pack Découverte",
    rolls: 1,
    discountPct: 0,
    pitch: "Équipez les premiers endroits essentiels de votre maison.",
  },
  {
    id: "maison",
    name: "Pack Maison",
    rolls: 2,
    discountPct: 15,
    pitch: "Vos escaliers, vos interrupteurs, vos passages : équipez plusieurs endroits de votre maison.",
    badge: "Notre recommandation",
  },
  {
    id: "complet",
    name: "Pack Complet",
    rolls: 3,
    discountPct: 20,
    pitch: "Équipez davantage de pièces, plusieurs étages ou votre commerce.",
    badge: "Meilleur prix par rouleau",
  },
];

export const DEFAULT_PACK: PackId = "maison";

/** Approved final prices — the computed values are asserted against these. */
export const APPROVED_TOTALS: Record<PackId, number> = {
  decouverte: 22_900,
  maison: 38_930,
  complet: 54_960,
};

export type PackPrice = {
  regular: number;
  total: number;
  savings: number;
  perRoll: number;
};

export function priceOf(pack: Pack): PackPrice {
  const regular = UNIT_PRICE * pack.rolls;
  // Integer arithmetic: no float rounding on FCFA amounts.
  const total = (regular * (100 - pack.discountPct)) / 100;
  if (!Number.isInteger(total)) throw new Error(`Non-integer total for ${pack.id}`);
  if (total !== APPROVED_TOTALS[pack.id]) {
    throw new Error(`Price drift on ${pack.id}: ${total} ≠ approved ${APPROVED_TOTALS[pack.id]}`);
  }
  return { regular, total, savings: regular - total, perRoll: total / pack.rolls };
}

export const getPack = (id: PackId) => PACKS.find((p) => p.id === id) ?? PACKS[1];

/** "22 900 FCFA" — plain spaces so the string is stable across browsers. */
export function fcfa(n: number): string {
  return `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

export const STARTING_PRICE = Math.min(...PACKS.map((p) => priceOf(p).total));
