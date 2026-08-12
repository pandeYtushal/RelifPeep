import React from 'react';
import Hero from '../components/Hero';
import ProblemSection from '../components/ProblemSection';
import HumanMomentSection from '../components/HumanMomentSection';
import ProductIntro from '../components/ProductIntro';
import DesignedForEveryone from '../components/DesignedForEveryone';
import FinalCTA from '../components/FinalCTA';

export default function HomePage({ onOpenEnquire, onOpenDemo }) {
  return (
    <main id="main-content" aria-label="Home">
      <Hero onOpenEnquire={onOpenEnquire} onOpenDemo={onOpenDemo} />
      <ProblemSection />
      <HumanMomentSection />
      <ProductIntro onOpenEnquire={onOpenEnquire} />
      <DesignedForEveryone />
      <FinalCTA onOpenEnquire={onOpenEnquire} />
    </main>
  );
}
