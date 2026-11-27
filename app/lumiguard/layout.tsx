import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";

import { PRODUCT, SEO, STORE } from "@/lib/lumiguard/product";
import { PACKS, priceOf } from "@/lib/lumiguard/pricing";

const display = Manrope({ subsets: ["latin"], variable: "--font-display", weight: ["600", "700", "800"], display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

/**
 * Where this landing page is hosted. Until it has its own host, canonical points
 * at the live eComPRO product page (the URL that actually exists and sells).
 */
const HOSTED = process.env.NEXT_PUBLIC_LUMIGUARD_SITE_URL;
const SITE = HOSTED ?? STORE.url;
const CANONICAL = HOSTED ? SEO.path : PRODUCT.checkoutUrl;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: SEO.title,
  description: SEO.description,
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: CANONICAL,
    siteName: STORE.name,
    locale: "fr_FR",
    type: "website",
    images: [{ url: SEO.ogImage, width: 1200, height: 630, alt: "LumiGuard™ — vos repères, même dans le noir" }],
  },
  twitter: { card: "summary_large_image", title: SEO.title, description: SEO.description, images: [SEO.ogImage] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#080D0B", width: "device-width", initialScale: 1 };

/** Product structured data: real prices only, no ratings (no verified reviews). */
const totals = PACKS.map((p) => priceOf(p).total);
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: PRODUCT.name,
  description: SEO.description,
  category: PRODUCT.category,
  brand: { "@type": "Brand", name: STORE.name },
  sku: "LUMIGUARD-1R",
  image: [`${SITE}${SEO.ogImage}`],
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: STORE.currency,
    lowPrice: Math.min(...totals),
    highPrice: Math.max(...totals),
    offerCount: PACKS.length,
    url: PRODUCT.checkoutUrl,
  },
};

export default function LumiGuardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${display.variable} ${body.variable} min-h-screen bg-lg-night font-body`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </div>
  );
}
