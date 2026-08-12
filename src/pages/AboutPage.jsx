import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function AboutPage({ onOpenEnquire }) {
  return (
    <main id="main-content" aria-label="About" className="pt-16">
      {/* Page Banner */}
      <div className="bg-[#F7F6F2] border-b border-[#D9D8D2] py-16 md:py-20">
        <div className="container-editorial">
          <p className="text-label text-[#6F746E] mb-4">
            About Relief Peep
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#171817] leading-tight max-w-2xl">
            Relief Peep began with a question everyone should have asked earlier.
          </h1>
        </div>
      </div>

      {/* Origin Section */}
      <section
        aria-labelledby="origin-heading"
        className="section-padding bg-[#F7F6F2] border-t border-[#D9D8D2]"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <p className="text-label text-[#6F746E]">
                Origin Story
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2
                id="origin-heading"
                className="text-3xl sm:text-4xl font-serif text-[#171817] leading-tight mb-6 max-w-xl"
              >
                An ordinary object that nobody had bothered to reconsider.
              </h2>
              <div className="space-y-6 text-base text-[#4A4D4A] leading-relaxed max-w-2xl">
                <p>
                  Relief Peep started not with a business idea, but with an observation. The toilet — an object used by every person, every day — had barely changed in design in a century. Not because it was optimal, but because it was overlooked.
                </p>
                <p>
                  The observation came from watching family members manage post-surgical conditions, and noticing how little physical support the existing fixture provided them. The question was simple: why hasn't anyone designed this better?
                </p>
                <p className="text-[#171817] font-medium">
                  Relief Peep is the attempt to answer that question properly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section
        aria-labelledby="values-heading"
        className="section-padding bg-[#171817] text-[#F7F6F2] border-t border-[#D9D8D2]"
      >
        <div className="container-editorial">
          <p className="text-label text-[#6F746E] mb-12">
            Core Principles
          </p>

          <div className="border-t border-[#2A2A28]">
            {[
              { title: 'Observation before solution', desc: 'We start by watching and understanding. We do not start with a predetermined product concept.' },
              { title: 'Honesty about what we know', desc: 'We distinguish between what is established, what we are testing and what remains uncertain.' },
              { title: 'Dignity as a design requirement', desc: 'The product should not look clinical or remedial. It should look considered and refined.' },
              { title: 'Make in India', desc: 'Designed and engineered in India, for both domestic and international markets.' },
            ].map(({ title, desc }) => (
              <div
                key={title}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-b border-[#2A2A28] items-start"
              >
                <div className="md:col-span-4">
                  <h3 className="font-serif text-xl sm:text-2xl text-[#F7F6F2]">
                    {title}
                  </h3>
                </div>
                <div className="md:col-span-8">
                  <p className="text-base text-[#6F746E] leading-relaxed max-w-xl">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        aria-label="About page CTA"
        className="py-16 bg-[#F7F6F2] border-t border-[#D9D8D2]"
      >
        <div className="container-editorial flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <p className="text-2xl sm:text-3xl font-serif text-[#171817] leading-tight max-w-xl">
            If you'd like to know more — about the product, or about working with us — we'd like to hear from you.
          </p>
          <button
            onClick={() => onOpenEnquire('general')}
            className="btn-primary shrink-0"
          >
            Get in Touch
            <ArrowUpRight size={14} aria-hidden />
          </button>
        </div>
      </section>
    </main>
  );
}
