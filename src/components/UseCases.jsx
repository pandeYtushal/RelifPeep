import React from 'react';
import { Home, Building2, Stethoscope, HeartPulse, Hotel, Globe2, ArrowRight } from 'lucide-react';

export default function UseCases({ onOpenEnquire }) {
  const cases = [
    {
      title: 'Modern Homes',
      category: 'Residential',
      desc: 'Comfort-focused bathroom design for families, post-op healing, and aging in place without hospital aesthetics.',
      icon: Home,
      badge: 'B2C Homeowners'
    },
    {
      title: 'Hospitals & Medical Hubs',
      category: 'Clinical Inpatient',
      desc: 'Supporting patient post-surgical recovery, colorectal care units, and dignity in recovery wards.',
      icon: Building2,
      badge: 'Healthcare Institutions'
    },
    {
      title: 'Outpatient Clinics',
      category: 'Specialist Care',
      desc: 'A considerate environment for proctology, gastroenterology, and pelvic wellness outpatient facilities.',
      icon: Stethoscope,
      badge: 'Clinical Outpatient'
    },
    {
      title: 'Care & Assisted Facilities',
      category: 'Senior & Assisted Care',
      desc: 'Designed for residents who need additional sitting comfort and easier standing transition.',
      icon: HeartPulse,
      badge: 'Senior Living'
    },
    {
      title: 'High-End Hospitality',
      category: 'Luxury Accessibility',
      desc: 'A future-forward opportunity for accessibility-focused boutique hotels and luxury wellness resorts.',
      icon: Hotel,
      badge: 'Hospitality & Wellness'
    },
    {
      title: 'Community Infrastructure',
      category: 'Inclusive Sanitation',
      desc: 'Public sanitation projects where inclusive design and universal human dignity matter most.',
      icon: Globe2,
      badge: 'Public Infrastructure'
    }
  ];

  return (
    <section id="use-cases" className="py-28 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#7C927C] block mb-3">
              07 — Application Environments
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#171717]">
              Where Relief Peep Belongs.
            </h2>
          </div>
          <p className="text-[#171717]/80 text-base max-w-md">
            From private master bathrooms to hospital recovery wings, Relief Peep seamlessly replaces traditional toilets.
          </p>
        </div>

        {/* 6 Use Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {cases.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border border-[#DCD8CF] hover:border-[#7C927C] shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2D4436] bg-[#FAF9F5] px-3 py-1 rounded-full border border-[#DCD8CF]">
                      {item.badge}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#FAF9F5] flex items-center justify-center text-[#7C927C] group-hover:bg-[#2D4436] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-[#171717] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#171717]/80 leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#DCD8CF]/60 flex items-center justify-between">
                  <span className="text-xs text-[#7C927C] font-semibold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <button
                    onClick={() => onOpenEnquire('usecase')}
                    className="text-xs font-bold text-[#2D4436] group-hover:translate-x-1 transition-transform flex items-center gap-1"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Architectural Image Banner */}
        <div className="rounded-3xl overflow-hidden shadow-xl border border-[#DCD8CF] relative min-h-[300px] flex items-center justify-center">
          <img
            src="/assets/relief_peep_usecase.png"
            alt="Relief Peep In Architectural Bathroom"
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          
          <div className="relative z-10 p-8 sm:p-12 text-white max-w-xl mr-auto">
            <span className="text-xs uppercase font-bold tracking-widest text-[#C69B68] block mb-2">
              Architectural Versatility
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold mb-4 leading-tight">
              Integrated seamlessly into any modern plumbing ecosystem.
            </h3>
            <p className="text-sm text-white/85 mb-6">
              Standard 12" rough-in dimensions ensure zero structural modifications for residential or commercial installations.
            </p>
            <button
              onClick={() => onOpenEnquire('general')}
              className="bg-[#FAF9F5] text-[#2D4436] hover:bg-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider shadow-md transition-all flex items-center gap-2"
            >
              <span>Download Installation Guide</span>
              <ArrowRight className="w-4 h-4 text-[#2D4436]" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
