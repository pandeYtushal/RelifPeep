import React from 'react';
import WhyReliefPeep from '../components/WhyReliefPeep';
import SocialProofSection from '../components/SocialProofSection';
import FinalCTA from '../components/FinalCTA';

export default function WhyReliefPage({ onOpenEnquire }) {
  return (
    <main id="main-content" aria-label="Why Relief" className="pt-16">
      {/* Banner */}
      <div className="bg-[#F7F6F2] border-b border-[#D9D8D2] py-16 md:py-20">
        <div className="container-editorial">
          <p className="text-label text-[#6F746E] mb-4">
            Why Relief
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#171817] leading-tight max-w-2xl">
            Not a redesign of the fixture.<br />
            <em className="italic text-[#526B59]">A reconsideration of the person.</em>
          </h1>
        </div>
      </div>

      <WhyReliefPeep hideHeader={true} />
      <SocialProofSection onOpenEnquire={onOpenEnquire} />
      <FinalCTA onOpenEnquire={onOpenEnquire} />
    </main>
  );
}
