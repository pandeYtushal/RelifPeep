import React from 'react';
import HowItWorks from '../components/HowItWorks';
import DevelopmentStory from '../components/DevelopmentStory';
import FinalCTA from '../components/FinalCTA';

export default function HowItWorksPage({ onOpenEnquire }) {
  return (
    <main id="main-content" aria-label="How It Works" className="pt-16">
      {/* Banner */}
      <div className="bg-[#F7F6F2] border-b border-[#D9D8D2] py-16 md:py-20">
        <div className="container-editorial">
          <p className="text-label text-[#6F746E] mb-4">
            How It Works
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#171817] leading-tight max-w-2xl">
            A physical product with a clear, simple operation.
          </h1>
        </div>
      </div>

      <HowItWorks hideHeader={true} />
      <DevelopmentStory />
      <FinalCTA onOpenEnquire={onOpenEnquire} />
    </main>
  );
}
