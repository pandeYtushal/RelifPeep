import React from 'react';

const PILLARS = [
  {
    number: '01',
    title: 'Comfort',
    desc: 'Seat geometry designed to reduce pressure on sensitive areas during use. Integrated self-cleaning property gets rid of manual stain removal.',
  },
  {
    number: '02',
    title: 'Dignity',
    desc: 'A product that looks considered, not clinical. Appropriate for any home.',
  },
  {
    number: '03',
    title: 'Support',
    desc: 'Structural and postural support for people who need it most.',
  },
  {
    number: '04',
    title: 'Access',
    desc: 'Designed for residential use, healthcare settings, and institutional environments.',
  },
];

export default function ProductIntro() {
  return (
    <section
      aria-labelledby="product-intro-heading"
      className="section-padding bg-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-4">
            <p className="text-label text-[#6F746E]">
              The Product
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2
              id="product-intro-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#171817] leading-tight max-w-xl"
            >
              Four principles that guided every decision.
            </h2>
          </div>
        </div>

        {/* Pillars List */}
        <div className="border-t border-[#D9D8D2]">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-[#D9D8D2] items-baseline hover:bg-white/40 transition-colors px-2 md:px-4"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="text-label text-[#6F746E] shrink-0 font-mono">
                  {pillar.number}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif text-[#171817] leading-none">
                  {pillar.title}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-base text-[#4A4D4A] leading-relaxed max-w-xl">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
