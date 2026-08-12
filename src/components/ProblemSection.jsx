import React from 'react';

export default function ProblemSection() {
  return (
    <section
      aria-labelledby="problem-heading"
      className="section-padding bg-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left Column — Label */}
          <div className="lg:col-span-4">
            <p className="text-label text-[#6F746E] mb-4">
              The Problem
            </p>
            <div className="w-12 h-[1px] bg-[#D9D8D2]" />
          </div>

          {/* Right Column — Editorial Copy */}
          <div className="lg:col-span-8">
            <h2
              id="problem-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#171817] leading-tight mb-8 max-w-xl"
            >
              A simple everyday act can become difficult.
            </h2>

            <div className="space-y-6 text-base text-[#4A4D4A] leading-relaxed max-w-2xl">
              <p>
                For millions of people — those recovering from surgery, managing chronic conditions, or simply getting older — the conventional toilet is not comfortable. It was designed for function, not for the wide range of human bodies and needs it serves.
              </p>
              <p>
                Conditions like piles, fissures, fistula and post-surgical recovery make an ordinary daily act genuinely difficult. Yet the design of the toilet has barely changed in a century.
              </p>
              <p className="text-[#171817] font-medium">
                Relief Peep begins with a different question: what if the toilet was designed around the person using it?
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
