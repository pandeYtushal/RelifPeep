import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const R_AND_D = [
  {
    area: 'Postural Research',
    desc: 'The seat geometry and angle specification draws from published research into squatting posture and anorectal mechanics. We reference this literature as design input, not as direct clinical evidence for this product.',
  },
  {
    area: 'Material Selection',
    desc: 'Vitreous china porcelain is selected for its hygienic properties, cleanability and thermal resistance. These are established material properties, not proprietary claims.',
  },
  {
    area: 'Self-Cleaning Chemistry',
    desc: 'The cleaning cycle uses established organic-acid-based chemistry. The concentration, cycle time and temperature settings are determined through testing, not assumed.',
  },
  {
    area: 'User Testing',
    desc: 'Prototype evaluation with representative users informs comfort assessment. We do not make clinical efficacy claims without clinical validation.',
  },
];

export default function SocialProofSection({ onOpenEnquire }) {
  return (
    <section
      aria-labelledby="rd-heading"
      className="section-padding bg-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-start">
          <div className="lg:col-span-4">
            <p className="text-label text-[#6F746E]">
              Research & Development
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2
              id="rd-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#171817] leading-tight mb-4 max-w-xl"
            >
              What we know. What we are testing.
            </h2>
            <p className="text-base text-[#4A4D4A] leading-relaxed max-w-xl">
              Relief Peep is in active development. We make claims only where we have evidence or clear design rationale — and we distinguish between what is established and what is still being validated.
            </p>
          </div>
        </div>

        <div className="border-t border-[#D9D8D2]">
          {R_AND_D.map(({ area, desc }, i) => (
            <div
              key={area}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-[#D9D8D2] items-start"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="text-label text-[#6F746E] font-mono shrink-0">
                  0{i + 1}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif text-[#171817]">
                  {area}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-base text-[#4A4D4A] leading-relaxed max-w-xl">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm text-[#6F746E] max-w-xl">
            We welcome contact from clinicians, researchers and engineers who are interested in contributing to the validation process.
          </p>
          <button
            onClick={() => onOpenEnquire('research')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#171817] hover:text-[#526B59] transition-colors shrink-0"
          >
            Get in Touch
            <ArrowUpRight size={14} aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
