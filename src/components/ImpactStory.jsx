import React from 'react';

const AREAS = [
  {
    title: 'India',
    body: 'India has a large and underserved population managing anorectal and post-surgical conditions with limited access to purpose-built products. Relief Peep is designed to be manufacturable and distributable within India.',
  },
  {
    title: 'Healthcare',
    body: 'Hospitals and rehabilitation centres are primary environments for this product — where patient dignity and hygiene are both essential, and where standard toilets are often genuinely inadequate.',
  },
  {
    title: 'Home',
    body: 'Most people who would benefit from a better toilet use it at home. Making this product available for residential installation is central to the project.',
  },
  {
    title: 'Institutional',
    body: 'Care homes, physiotherapy centres and long-stay facilities have distinct procurement and installation requirements. Relief Peep is designed with these environments in mind.',
  },
];

export default function ImpactStory({ hideHeader = false }) {
  return (
    <section
      aria-labelledby="impact-heading"
      className="section-padding bg-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        {!hideHeader && (
          <div className="mb-16">
            <p className="text-label text-[#6F746E] mb-4">
              Impact
            </p>
            <h2
              id="impact-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#171817] leading-tight max-w-xl"
            >
              Everyday problems are worth taking seriously.
            </h2>
          </div>
        )}

        <div className="border-y border-[#D9D8D2] py-10 my-12">
          <p className="text-2xl sm:text-3xl lg:text-4xl font-serif text-[#171817] leading-relaxed italic max-w-4xl">
            "The impact of a better toilet is not dramatic. It is quiet — the absence of daily pain, the preservation of dignity, the ability to manage a chronic condition without the toilet making it worse."
          </p>
        </div>

        <div className="border-t border-[#D9D8D2]">
          {AREAS.map((area, i) => (
            <div
              key={area.title}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-[#D9D8D2] items-start"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="text-label text-[#6F746E] font-mono shrink-0">
                  0{i + 1}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif text-[#171817]">
                  {area.title}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-base text-[#4A4D4A] leading-relaxed max-w-xl">
                  {area.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
