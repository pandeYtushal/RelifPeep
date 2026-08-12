import React from 'react';
import ImpactStory from '../components/ImpactStory';
import FinalCTA from '../components/FinalCTA';

export default function ImpactPage({ onOpenEnquire }) {
  return (
    <main id="main-content" aria-label="Impact" className="pt-16">
      {/* Banner */}
      <div className="bg-[#F7F6F2] border-b border-[#D9D8D2] py-16 md:py-20">
        <div className="container-editorial">
          <p className="text-label text-[#6F746E] mb-4">
            Social & Product Impact
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#171817] leading-tight max-w-2xl">
            Everyday problems are worth taking seriously.
          </h1>
        </div>
      </div>

      <ImpactStory onOpenEnquire={onOpenEnquire} hideHeader={true} />
      <FinalCTA onOpenEnquire={onOpenEnquire} />
    </main>
  );
}
