import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function DesignedForEveryone() {
  return (
    <section
      aria-labelledby="designed-for-heading"
      className="section-padding bg-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <p className="text-label text-[#6F746E] mb-6">
              Audience
            </p>

            <h2
              id="designed-for-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#171817] leading-[1.08] tracking-tight mb-6"
            >
              Designed for specific needs.<br />
              <em className="italic text-[#526B59]">Useful far beyond them.</em>
            </h2>

            <p className="text-base text-[#4A4D4A] leading-relaxed max-w-xl">
              Relief Peep was conceived for people managing specific conditions. But thoughtful design rarely stops there. A product that reduces discomfort for one person typically improves the experience for many.
            </p>
          </div>

          {/* Right Column — Audience List */}
          <div className="lg:col-span-5">
            <div className="border-t border-[#D9D8D2]">
              {['Post-Surgical Recovery', 'Chronic Conditions', 'Healthcare Environments', 'Residential Homes'].map((item, i) => (
                <div
                  key={item}
                  className="py-4 border-b border-[#D9D8D2] flex items-center justify-between"
                >
                  <span className="text-base font-medium text-[#171817]">{item}</span>
                  <span className="text-label text-[#6F746E] font-mono">0{i + 1}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/who-its-for"
                onClick={() => window.scrollTo(0, 0)}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#171817] hover:text-[#526B59] transition-colors"
              >
                See all applications
                <ArrowUpRight size={14} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
