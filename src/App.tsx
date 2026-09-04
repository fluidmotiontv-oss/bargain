/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { CopyAngle, LandingCopy, FeatureModule } from './types';
import { PRESET_COPY } from './data/copyPresets';
import CopyBar from './components/CopyBar';
import StorefrontHeader from './components/StorefrontHeader';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import ModulesGrid from './components/ModulesGrid';
import PricingSection from './components/PricingSection';
import FaqSection from './components/FaqSection';
import LotusPianoFrequencyHealer from './components/LotusPianoFrequencyHealer';
import Dragon9SalesmanIntro from './components/Dragon9SalesmanIntro';
import StorefrontFooter from './components/StorefrontFooter';
import CopyStudioModal from './components/CopyStudioModal';
import CheckoutModal from './components/CheckoutModal';

export default function App() {
  const [activeAngle, setActiveAngle] = useState<CopyAngle>('sovereign-philosopher');
  const [currentCopy, setCurrentCopy] = useState<LandingCopy>(PRESET_COPY['sovereign-philosopher']);
  const [stripeUrl, setStripeUrl] = useState<string>(() => {
    return localStorage.getItem('sovereign_stripe_url') || 'https://buy.stripe.com/test_sovereign_toolkit_27';
  });
  const [isStudioOpen, setIsStudioOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    localStorage.setItem('sovereign_stripe_url', stripeUrl);
  }, [stripeUrl]);

  const handleSelectAngle = (angle: CopyAngle) => {
    setActiveAngle(angle);
    setCurrentCopy(PRESET_COPY[angle]);
  };

  const handleScrollTo = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleUpdateHeroCopy = (updated: Partial<LandingCopy['hero']>) => {
    setCurrentCopy((prev) => ({
      ...prev,
      hero: { ...prev.hero, ...updated },
    }));
  };

  const handleUpdateManifestoCopy = (updated: Partial<LandingCopy['manifesto']>) => {
    setCurrentCopy((prev) => ({
      ...prev,
      manifesto: { ...prev.manifesto, ...updated },
    }));
  };

  const handleUpdateModules = (updated: FeatureModule[]) => {
    setCurrentCopy((prev) => ({
      ...prev,
      features: { ...prev.features, items: updated },
    }));
  };

  const handleUpdatePricing = (updated: Partial<LandingCopy['pricing']>) => {
    setCurrentCopy((prev) => ({
      ...prev,
      pricing: { ...prev.pricing, ...updated },
    }));
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#E5E5E5] flex flex-col selection:bg-[#F27D26] selection:text-black relative overflow-x-hidden">
      {/* Side Watermark from Bold Typography design */}
      <div 
        aria-hidden="true" 
        className="hidden xl:block fixed right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[9px] uppercase tracking-[0.5em] text-white/20 select-none pointer-events-none z-30 font-mono"
      >
        THE BEST TIME YOU WILL FOREVER SPEND
      </div>

      {/* Top Copywriting Studio Control Bar */}
      <CopyBar
        activeAngle={activeAngle}
        onSelectAngle={handleSelectAngle}
        onOpenStudio={() => setIsStudioOpen(true)}
        isEditMode={isEditMode}
        onToggleEditMode={() => setIsEditMode(!isEditMode)}
        stripeUrl={stripeUrl}
      />

      {/* Main Header */}
      <StorefrontHeader
        onCheckout={() => setIsCheckoutOpen(true)}
        onScrollTo={handleScrollTo}
      />

      {/* Main Storefront Landing Page */}
      <main className="flex-1">
        {/* Hero Section with Embedded Live D9 Clock */}
        <HeroSection
          copy={currentCopy.hero}
          onUpdateHeroCopy={handleUpdateHeroCopy}
          isEditMode={isEditMode}
          onCheckout={() => setIsCheckoutOpen(true)}
          onScrollToClock={() => handleScrollTo('clock-section')}
          onScrollToSalesman={() => handleScrollTo('dragon9-salesman')}
        />

        {/* Dragon 9: Synchronise Time — The Master Salesman Pitch */}
        <Dragon9SalesmanIntro
          onCheckout={() => setIsCheckoutOpen(true)}
          onApplyAngle={handleSelectAngle}
          activeAngle={activeAngle}
        />

        {/* Manifesto & The 90/9/1 Sovereign Split */}
        <StorySection
          copy={currentCopy.manifesto}
          onUpdateCopy={handleUpdateManifestoCopy}
          isEditMode={isEditMode}
        />

        {/* The 6 Core Modules Grid */}
        <ModulesGrid
          badge={currentCopy.features.badge}
          title={currentCopy.features.title}
          subtitle={currentCopy.features.subtitle}
          items={currentCopy.features.items}
          isEditMode={isEditMode}
          onUpdateItems={handleUpdateModules}
        />

        {/* Lotus Piano & Frequency Healer & Tuner */}
        <LotusPianoFrequencyHealer />

        {/* Pricing & Checkout Section */}
        <PricingSection
          copy={currentCopy.pricing}
          onCheckout={() => setIsCheckoutOpen(true)}
          stripeUrl={stripeUrl}
          isEditMode={isEditMode}
          onUpdateCopy={handleUpdatePricing}
        />

        {/* FAQ Section */}
        <FaqSection
          badge={currentCopy.faq.badge}
          title={currentCopy.faq.title}
          subtitle={currentCopy.faq.subtitle}
          items={currentCopy.faq.items}
          isEditMode={isEditMode}
        />
      </main>

      {/* Footer */}
      <StorefrontFooter
        tagline={currentCopy.footer.tagline}
        legal={currentCopy.footer.legal}
        onOpenStudio={() => setIsStudioOpen(true)}
      />

      {/* Copywriting Studio Modal (AI Generator, Angles, Markdown Export, Stripe Link) */}
      <CopyStudioModal
        isOpen={isStudioOpen}
        onClose={() => setIsStudioOpen(false)}
        activeAngle={activeAngle}
        onSelectAngle={handleSelectAngle}
        currentCopy={currentCopy}
        onUpdateCopy={setCurrentCopy}
        stripeUrl={stripeUrl}
        onUpdateStripeUrl={setStripeUrl}
        isEditMode={isEditMode}
        onToggleEditMode={() => setIsEditMode(!isEditMode)}
      />

      {/* Instant Checkout / Delivery Preview Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        stripeUrl={stripeUrl}
        price={currentCopy.pricing.salePrice}
      />
    </div>
  );
}
