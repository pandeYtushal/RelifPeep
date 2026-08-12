import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const FEATURES = [
  {
    label: 'Form',
    title: 'Wall-Composed Automation',
    desc: 'The whole system is fixed within a wall cavity. Integrated proximity sensors perform full automation—extending the seat outward automatically when the user reaches 1 foot close to the system.',
  },
  {
    label: 'Support',
    title: '35° Medically Proven Geometry',
    desc: 'Specially engineered at a medically proven 35° butt-to-seat angle. Designed for optimal body alignment, proper bowel relaxation, and painless waste removal.',
  },
  {
    label: 'Hygiene',
    title: 'Vapour Self-Cleaning System & Water Temperature Adjustment',
    desc: 'Uses sensors to flush and deploy high-temperature vaporized carbonates and organic acids that condense to resist stains. Cleans twice: when the pot reaches its capacity limit and after user exit. (System flushes as many times as pot reaches its limit, standard or set by user. System also has temperature adjustment property which enables user to use water at the needed temperature.)',
  },
  {
    label: 'Control',
    title: 'Manual & Custom Controls',
    desc: 'Manual cleaning can be triggered at any time with just a single button press. Capacity limits and sensor defaults are user-configurable. Flush capacity limits, water temperature, and cleaning are user-configurable.',
  },
];

export default function Interactive3DViewer({ onOpenEnquire, hideHeader = false }) {
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <section
      aria-labelledby="product-detail-heading"
      className="section-padding bg-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left — Product Image with Schematic Indicators */}
          <div className="lg:col-span-7">
            <p className="text-label text-[#6F746E] mb-4">
              Product Architecture
            </p>

            <div className="relative bg-[#EEECEA] border border-[#D9D8D2] overflow-hidden rounded-sm">
              <img
                src="/assets/relief_peep_product_architecture.jpg"
                alt="35° inclined ceramic toilet seat with wall cavity mounted hydraulic support system"
                loading="lazy"
                className="w-full h-auto object-cover block"
              />

              {/* Schematic overlay markers */}
              <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between">
                {FEATURES.map((f, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 transition-opacity duration-300 ${
                      activeFeature === i ? 'opacity-100' : 'opacity-40'
                    }`}
                  >
                    <div
                      className={`h-[1px] w-8 transition-colors ${
                        activeFeature === i ? 'bg-[#526B59]' : 'bg-[#D9D8D2]'
                      }`}
                    />
                    <span
                      className={`text-[0.625rem] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-sm bg-[#F7F6F2]/90 backdrop-blur-xs ${
                        activeFeature === i ? 'text-[#171817] border border-[#526B59]' : 'text-[#6F746E]'
                      }`}
                    >
                      {f.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Interactive Feature Selector */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {!hideHeader && (
              <h2
                id="product-detail-heading"
                className="text-3xl sm:text-4xl font-serif text-[#171817] leading-tight mb-8"
              >
                The parts that matter.
              </h2>
            )}

            <div className="border-t border-[#D9D8D2]">
              {FEATURES.map((feature, i) => (
                <button
                  key={i}
                  onClick={() => setActiveFeature(i)}
                  className="w-full text-left py-6 border-b border-[#D9D8D2] transition-colors focus:outline-none cursor-pointer"
                  aria-pressed={activeFeature === i}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-serif text-xl sm:text-2xl transition-colors ${
                        activeFeature === i ? 'text-[#171817] font-semibold' : 'text-[#6F746E]'
                      }`}
                    >
                      {feature.title}
                    </span>
                    <span className="text-label text-[#6F746E] font-mono">
                      0{i + 1}
                    </span>
                  </div>

                  {activeFeature === i && (
                    <p className="text-sm text-[#4A4D4A] leading-relaxed max-w-md mt-3 animate-fade-in">
                      {feature.desc}
                    </p>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-8">
              <button
                onClick={() => onOpenEnquire('demo')}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#171817] hover:text-[#526B59] transition-colors"
              >
                Request a Product Demonstration
                <ArrowUpRight size={14} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
