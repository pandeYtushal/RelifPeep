import React from 'react';

const STEPS = [
  {
    number: '01',
    title: 'Approach (Wall-Composed & Sensors)',
    desc: 'The whole system is fixed in a wall cavity. Integrated sensors automate the process, enabling the seat to pull out automatically as soon as the user reaches 1 foot close to the system.',
  },
  {
    number: '02',
    title: 'Position (35° Medically Proven Seat)',
    desc: 'Features a medically proven 35° butt-to-seat design specification. Aligns the body anatomically for proper, effortless, and painless waste removal.',
  },
  {
    number: '03',
    title: 'Dual-Stage Vapour Self-Cleaning & Manual Press',
    desc: 'Sensors automate flushing and deploy high-temp vaporized carbonates and organic acids that condense to resist stain. Cleans twice (at capacity/reach limit and post-use exit). Manual cleaning is also available with just a single press.',
  },
];

export default function HowItWorks({ hideHeader = false }) {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="section-padding bg-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        {!hideHeader && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
            <div className="lg:col-span-4">
              <p className="text-label text-[#6F746E]">
                How It Works
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2
                id="how-it-works-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#171817] leading-tight max-w-xl"
              >
                A physical product with a clear, simple operation.
              </h2>
            </div>
          </div>
        )}

        <div className="border-t border-[#D9D8D2]">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-[#D9D8D2] items-start"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="text-label text-[#6F746E] font-mono shrink-0">
                  {step.number}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif text-[#171817]">
                  {step.title}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-base text-[#4A4D4A] leading-relaxed max-w-xl">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
