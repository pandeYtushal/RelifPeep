import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Hero({ onOpenEnquire }) {
  return (
    <section
      aria-label="Hero"
      className="hero-surface pt-24 lg:pt-28 min-h-[calc(100vh-4rem)] grid grid-cols-1 lg:grid-cols-12 border-b border-[#D9D8D2] overflow-hidden"
    >
      {/* Left — Text Column (Expanded Grid Span) */}
      <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 xl:p-24 flex flex-col justify-center border-r-0 lg:border-r border-[#D9D8D2]">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <p className="text-label text-[#2D4436] font-bold mb-4">
            Relief Peep — India
          </p>

          {/* Primary Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-serif text-[#171817] leading-[1.02] tracking-tight mb-3 font-normal">
            Engineered<br />
            <em className="italic text-[#2D4436]">for Relief.</em>
          </h1>

          <p className="text-2xl sm:text-3xl lg:text-4xl font-serif text-[#2D4436] italic font-normal mb-6">
            Designed for Everyone.
          </p>

          {/* Body Copy */}
          <p className="text-base sm:text-lg text-[#171817] font-medium leading-relaxed max-w-xl mb-8">
            A toilet designed around the human body — built for people who need greater comfort during recovery and everyday use.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <Link
              to="/product"
              className="btn-primary !py-3.5 !px-6 text-sm"
              onClick={() => window.scrollTo(0, 0)}
            >
              Explore the Design
              <ArrowUpRight size={15} aria-hidden />
            </Link>
            <button
              onClick={() => onOpenEnquire('general')}
              className="btn-secondary !py-3.5 !px-6 text-sm font-semibold"
            >
              Enquire Now
            </button>
          </div>

          {/* Tagline label */}
          <div className="pt-6 border-t border-[#D9D8D2] max-w-md">
            <p className="text-label text-[#2D4436] font-bold">
              Make in India — Human Engineering
            </p>
          </div>
        </div>
      </div>

      {/* Right — Product Image Column */}
      <div className="lg:col-span-5 relative min-h-[400px] lg:min-h-full overflow-hidden flex items-center">
        <img
          src="/assets/relief_peep_hero.png"
          alt="Relief Peep — wall-composed retractable toilet designed for comfort and dignity"
          loading="eager"
          className="hero-image-frame w-full h-full object-cover object-[center_35%] block min-h-[400px] lg:min-h-full"
        />
      </div>
    </section>
  );
}
