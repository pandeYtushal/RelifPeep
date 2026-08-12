import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FinalCTA({ onOpenEnquire }) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="section-padding bg-[#171817] text-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <p className="text-label text-[#6F746E] mb-6">
              Relief Peep
            </p>
            <h2
              id="cta-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#F7F6F2] leading-[1.08] tracking-tight"
            >
              Something ordinary,<br />
              <em className="italic text-[#526B59]">designed properly.</em>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={() => onOpenEnquire('general')}
              className="btn-dark"
            >
              Enquire
              <ArrowUpRight size={14} aria-hidden />
            </button>

            <Link
              to="/product"
              onClick={() => window.scrollTo(0, 0)}
              className="btn-secondary !text-[#F7F6F2] !border-[#3A3A38] hover:!border-[#6F746E]"
            >
              Explore the Design
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
