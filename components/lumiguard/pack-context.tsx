"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { DEFAULT_PACK, getPack, priceOf, type Pack, type PackId, type PackPrice } from "@/lib/lumiguard/pricing";
import { track } from "@/lib/lumiguard/track";

type Ctx = {
  pack: Pack;
  price: PackPrice;
  /** true once the visitor picked a pack themselves (not the preselection). */
  chosen: boolean;
  select: (id: PackId, source: string) => void;
};

const PackContext = createContext<Ctx | null>(null);

export function PackProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<PackId>(DEFAULT_PACK);
  const [chosen, setChosen] = useState(false);

  const select = useCallback((next: PackId, source: string) => {
    setId(next);
    setChosen(true);
    const p = getPack(next);
    track("bundle_select", { pack: next, rolls: p.rolls, value: priceOf(p).total, source });
  }, []);

  const value = useMemo(() => {
    const pack = getPack(id);
    return { pack, price: priceOf(pack), chosen, select };
  }, [id, chosen, select]);

  return <PackContext.Provider value={value}>{children}</PackContext.Provider>;
}

export function usePack() {
  const ctx = useContext(PackContext);
  if (!ctx) throw new Error("usePack must be used inside <PackProvider>");
  return ctx;
}
