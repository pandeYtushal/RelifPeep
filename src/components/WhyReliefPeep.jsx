import React from 'react';

export default function WhyReliefPeep({ hideHeader = false }) {
  return (
    <section
      aria-labelledby="why-relief-heading"
      className="section-padding bg-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        {/* Header */}
        {!hideHeader && (
          <div className="mb-16">
            <p className="text-label text-[#6F746E] mb-4">
              A Different Approach
            </p>
            <h2
              id="why-relief-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#171817] leading-tight max-w-xl"
            >
              Not a redesign of the fixture. A reconsideration of the person.
            </h2>
          </div>
        )}

        {/* 2-Panel Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#D9D8D2] border border-[#D9D8D2]">
          {/* Conventional Panel */}
          <div className="bg-[#F7F6F2] p-8 md:p-12">
            <p className="text-label text-[#6F746E] mb-8">
              Conventional Design
            </p>
            <div className="space-y-8">
              {[
                { title: 'Standardised', desc: 'Designed for mass production, not individual variation.' },
                { title: 'Function-first', desc: 'Optimised for manufacture and plumbing, not posture.' },
                { title: 'Generic geometry', desc: 'A single form intended to serve everyone — optimised for no one in particular.' },
                { title: 'Chemical maintenance', desc: 'Relies on manual chemical cleaning to maintain hygiene standards.' },
              ].map(({ title, desc }) => (
                <div key={title}>
                  <p className="text-base font-semibold text-[#171817] mb-1">
                    {title}
                  </p>
                  <p className="text-sm text-[#4A4D4A] leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Relief Peep Panel */}
          <div className="bg-[#171817] text-[#F7F6F2] p-8 md:p-12">
            <p className="text-label text-[#526B59] mb-8">
              Relief Peep
            </p>
            <div className="space-y-8">
              {[
                { title: 'Human-centred', desc: 'Designed around observation of how people actually use the space.' },
                { title: 'Comfort-oriented', desc: 'Seat geometry and posture angle chosen to reduce strain and pressure.' },
                { title: 'Purposeful form', desc: 'Every surface decision was made with a reason. Nothing is arbitrary.' },
                { title: 'Integrated hygiene', desc: 'Self-cleaning mechanism designed into the unit — not added as an afterthought.' },
              ].map(({ title, desc }) => (
                <div key={title}>
                  <p className="text-base font-semibold text-[#F7F6F2] mb-1">
                    {title}
                  </p>
                  <p className="text-sm text-[#6F746E] leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-[#6F746E] italic mt-6">
          Claims above describe design intent and rationale. Performance characteristics are subject to physical testing and validation.
        </p>
      </div>
    </section>
  );
}
