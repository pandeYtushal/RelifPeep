import React from 'react';

export default function HumanMomentSection() {
  return (
    <section
      aria-labelledby="human-moment-heading"
      className="section-padding bg-[#171817] text-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        <div className="max-w-3xl">
          <p className="text-label text-[#6F746E] mb-8">
            Design Philosophy
          </p>

          <h2
            id="human-moment-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#F7F6F2] leading-[1.08] tracking-tight mb-4"
          >
            We didn't start by redesigning a toilet.
          </h2>

          <p className="text-2xl sm:text-3xl font-serif text-[#6F746E] italic leading-snug mb-10 font-light">
            We started by understanding the person using it.
          </p>

          <div className="w-12 h-[2px] bg-[#526B59] mb-10" />

          <p className="text-base sm:text-lg text-[#6F746E] leading-relaxed max-w-2xl">
            Most products are designed around manufacturing constraints, cost targets and average assumptions. Relief Peep was designed around observation — watching how people actually use a space, what causes discomfort, and what small changes in geometry, posture and surface can make a meaningful difference.
          </p>
        </div>
      </div>
    </section>
  );
}
