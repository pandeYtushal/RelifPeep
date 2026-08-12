import React from 'react';

const STAGES = [
  { label: 'Observe', desc: 'Watching how people actually use the space — what causes discomfort and why.' },
  { label: 'Research', desc: 'Understanding existing product constraints, material limitations and postural literature.' },
  { label: 'Concept', desc: 'Generating and testing form ideas against the observed problems. Many rejected.' },
  { label: 'Prototype', desc: 'Physical models to test geometry, seat form, wall integration and scale.' },
  { label: 'Test', desc: 'Evaluating comfort, stability, cleaning access and installation feasibility.' },
  { label: 'Refine', desc: 'Iterating on everything that testing identified as insufficient.' },
  { label: 'Product', desc: 'The result of that process — designed to be manufactured, installed and used.' },
];

export default function DevelopmentStory() {
  return (
    <section
      aria-labelledby="development-heading"
      className="section-padding bg-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-4">
            <p className="text-label text-[#6F746E]">
              Development
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2
              id="development-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#171817] leading-tight max-w-xl"
            >
              How a product goes from observation to object.
            </h2>
          </div>
        </div>

        <div className="border-t border-[#D9D8D2]">
          {STAGES.map((stage, i) => (
            <div
              key={stage.label}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 md:py-8 border-b border-[#D9D8D2] items-start"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="text-label text-[#6F746E] font-mono shrink-0">
                  0{i + 1}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif text-[#171817]">
                  {stage.label}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-base text-[#4A4D4A] leading-relaxed max-w-xl">
                  {stage.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
