"use client";

import { MotionConfig } from "framer-motion";

import { AnnouncementBar } from "@/components/lumiguard/announcement-bar";
import { CinematicHero } from "@/components/lumiguard/cinematic-hero";
import { Demonstration, Faq, FinalCTA, Footer, TrustSection } from "@/components/lumiguard/closing";
import { BenefitsGrid, ComparisonTable, HowItWorks, ProductTechnology, UseCaseBentoGrid } from "@/components/lumiguard/features";
import { PackProvider } from "@/components/lumiguard/pack-context";
import { OfferSection, StickyMobileCTA } from "@/components/lumiguard/purchase";
import { BeforeAfterSection, ProblemSection, ProductReveal } from "@/components/lumiguard/story";

/**
 * LumiGuard™ — single-product landing page, angle "coupures d'électricité".
 * Story: problème → frustration → solution → démonstration → désir → confiance → offre → commande.
 * The order itself is placed on the native eComPRO cash-on-delivery form.
 */
export default function LumiGuardPage() {
  return (
    <MotionConfig reducedMotion="user">
      <PackProvider>
        <AnnouncementBar />
        <main>
          <CinematicHero />
          <ProblemSection />
          <ProductReveal />
          <BeforeAfterSection />
          <BenefitsGrid />
          <HowItWorks />
          <UseCaseBentoGrid />
          <ProductTechnology />
          <ComparisonTable />
          <OfferSection />
          <Demonstration />
          <TrustSection />
          <Faq />
          <FinalCTA />
        </main>
        <Footer />
        <StickyMobileCTA />
      </PackProvider>
    </MotionConfig>
  );
}
