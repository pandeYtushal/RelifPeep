import React from 'react';
import WhoIsItFor from '../components/WhoIsItFor';
import FinalCTA from '../components/FinalCTA';

export default function WhoItsForPage({ onOpenEnquire }) {
  return (
    <main id="main-content" aria-label="Who It's For" className="pt-16">
      {/* Banner */}
      <div className="bg-[#F7F6F2] border-b border-[#D9D8D2] py-16 md:py-20">
        <div className="container-editorial">
          <p className="text-label text-[#6F746E] mb-4">
            Applications
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#171817] leading-tight max-w-2xl">
            Designed for specific needs.<br />
            <em className="italic text-[#526B59]">Useful far beyond them.</em>
          </h1>
        </div>
      </div>

      <WhoIsItFor hideHeader={true} />
      <FinalCTA onOpenEnquire={onOpenEnquire} />
    </main>
  );
}
