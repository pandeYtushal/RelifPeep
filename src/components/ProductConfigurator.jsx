import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const ENQUIRY_TYPES = [
  { id: 'home', label: 'Residential Home', desc: 'For personal or family installation.' },
  { id: 'healthcare', label: 'Healthcare / Hospital', desc: 'Ward or clinic procurement.' },
  { id: 'institutional', label: 'Institutional', desc: 'Care facilities, rehabilitation centres.' },
  { id: 'demo', label: 'Request a Demo', desc: 'See the product before committing.' },
];

const QUANTITIES = ['1 unit', '2–5 units', '6–20 units', '20+ units'];

export default function ProductConfigurator({ onOpenEnquire }) {
  const [selectedType, setSelectedType] = useState('home');
  const [selectedQty, setSelectedQty] = useState('1 unit');

  return (
    <section
      aria-labelledby="enquiry-heading"
      className="section-padding bg-[#171817] text-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-label text-[#526B59] mb-6">
              Enquiry
            </p>
            <h2
              id="enquiry-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F7F6F2] leading-tight mb-6 max-w-md"
            >
              Tell us about your requirements.
            </h2>
            <p className="text-base text-[#6F746E] leading-relaxed max-w-md">
              We will follow up with relevant product specifications, pricing information and, if appropriate, arrange a physical demonstration.
            </p>
          </div>

          {/* Right Column — Selector Controls */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {/* Environment selector */}
            <div>
              <p className="text-label text-[#6F746E] mb-4">
                Intended Environment
              </p>
              <div className="border-t border-[#2A2A28]">
                {ENQUIRY_TYPES.map(({ id, label, desc }) => (
                  <button
                    key={id}
                    onClick={() => setSelectedType(id)}
                    aria-pressed={selectedType === id}
                    className="w-full text-left py-4 border-b border-[#2A2A28] flex items-center justify-between gap-4 transition-colors cursor-pointer group"
                  >
                    <div>
                      <p className={`text-base transition-colors ${
                        selectedType === id ? 'text-[#F7F6F2] font-medium' : 'text-[#6F746E] group-hover:text-[#F7F6F2]'
                      }`}>
                        {label}
                      </p>
                      {selectedType === id && (
                        <p className="text-xs text-[#6F746E] mt-1 animate-fade-in">
                          {desc}
                        </p>
                      )}
                    </div>
                    <div
                      className={`w-3.5 h-3.5 rounded-full border transition-all shrink-0 ${
                        selectedType === id
                          ? 'bg-[#526B59] border-[#526B59]'
                          : 'border-[#3A3A38] bg-transparent'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <p className="text-label text-[#6F746E] mb-4">
                Approximate Quantity
              </p>
              <div className="flex flex-wrap gap-3">
                {QUANTITIES.map(qty => (
                  <button
                    key={qty}
                    onClick={() => setSelectedQty(qty)}
                    aria-pressed={selectedQty === qty}
                    className={`px-4 py-2.5 border text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                      selectedQty === qty
                        ? 'border-[#526B59] text-[#F7F6F2] bg-[#526B59]/20'
                        : 'border-[#2A2A28] text-[#6F746E] hover:border-[#6F746E] hover:text-[#F7F6F2]'
                    }`}
                  >
                    {qty}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                onClick={() => onOpenEnquire(selectedType)}
                className="btn-dark w-full sm:w-auto"
              >
                Submit Enquiry
                <ArrowUpRight size={14} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
