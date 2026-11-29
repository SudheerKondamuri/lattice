import { LandingHeader } from "@/components/landing/header";
import { MarketingHero } from "@/components/marketing-hero";
import { ProductRevealSection } from "@/components/landing/product-reveal";
import { KnowledgeAndInspectionSections } from "@/components/landing/knowledge-inspection";
import { CorrectionAndEvaluationSections } from "@/components/landing/correction-evaluation";
import { WorkflowAndDeploymentSections } from "@/components/landing/workflow-deployment";
import { PricingFaqAndFooterSections } from "@/components/landing/pricing-faq-footer";

export function Marketing() {
  return (
    <div className="lattice-page">
      <LandingHeader />
      <main id="main-content">
        <MarketingHero />
        <ProductRevealSection />
        <KnowledgeAndInspectionSections />
        <CorrectionAndEvaluationSections />
        <WorkflowAndDeploymentSections />
        <PricingFaqAndFooterSections />
      </main>
    </div>
  );
}
