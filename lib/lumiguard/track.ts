/**
 * Lightweight, privacy-safe event layer.
 *
 * - Pushes every interaction to window.dataLayer (GTM/GA4-ready).
 * - Forwards commerce events to Meta / TikTok / GA4 only if their snippets are
 *   already on the page. No pixel ID is installed by this code: the store's
 *   existing IDs must be reused (none are exposed through eComPRO MCP).
 * - Never sends names, phone numbers or addresses.
 * - The order itself happens on the eComPRO form, which fires the real
 *   Purchase/Lead events — we only fire InitiateCheckout here, so there is no
 *   duplicate conversion.
 */

type Props = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (...args: unknown[]) => void };
    gtag?: (...args: unknown[]) => void;
  }
}

const VARIANT_KEY = "lg_cv";

export type CreativeVariant = "A" | "B" | "C";

/** Creative execution under test (?cv=A|B|C), sticky for the session. */
export function getCreativeVariant(): CreativeVariant {
  if (typeof window === "undefined") return "A";
  const fromUrl = new URLSearchParams(window.location.search).get("cv")?.toUpperCase();
  if (fromUrl === "A" || fromUrl === "B" || fromUrl === "C") {
    try { sessionStorage.setItem(VARIANT_KEY, fromUrl); } catch {}
    return fromUrl;
  }
  try {
    const v = sessionStorage.getItem(VARIANT_KEY);
    if (v === "A" || v === "B" || v === "C") return v;
  } catch {}
  return "A";
}

export function track(event: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  const payload = { event: `lg_${event}`, creative_variant: getCreativeVariant(), ...props };
  (window.dataLayer ||= []).push(payload);

  const value = typeof props.value === "number" ? props.value : undefined;
  const commerce = value !== undefined ? { value, currency: "XAF", content_ids: ["cmwzhy9p4013vd8fk3omrw2w1"], content_type: "product" } : {};

  if (event === "initiate_checkout") {
    window.fbq?.("track", "InitiateCheckout", { ...commerce, num_items: props.rolls });
    window.ttq?.track("InitiateCheckout", commerce);
    window.gtag?.("event", "begin_checkout", { value, currency: "XAF" });
  } else if (event === "bundle_select") {
    window.fbq?.("trackCustom", "BundleSelect", commerce);
  }
}

/** Forward attribution (utm_*, fbclid, cv…) to the eComPRO product page. */
export function checkoutHref(base: string, rolls: number): string {
  if (typeof window === "undefined") return base;
  const url = new URL(base);
  const here = new URLSearchParams(window.location.search);
  here.forEach((v, k) => {
    if (/^utm_|^fbclid$|^ttclid$|^gclid$/.test(k)) url.searchParams.set(k, v);
  });
  url.searchParams.set("pack", String(rolls));
  url.searchParams.set("cv", getCreativeVariant());
  return url.toString();
}
