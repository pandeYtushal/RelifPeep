import React from 'react';

const AUDIENCES = [
  {
    id: 'Recovery',
    title: 'Recovery',
    body: 'People recovering from anorectal or abdominal surgery often face significant discomfort with standard toilet designs. Relief Peep was designed with this use case as a primary consideration — reduced strain, easier positioning, gentler pressure.',
  },
  {
    id: 'Chronic Conditions',
    title: 'Chronic Conditions',
    body: 'For those managing piles, fissures, fistula or related conditions on an ongoing basis, the daily act of using the toilet can be genuinely painful. A better-designed toilet does not replace medical treatment — but it can reduce unnecessary aggravation.',
  },
  {
    id: 'Healthcare',
    title: 'Healthcare',
    body: 'Hospitals, care facilities and rehabilitation centres require sanitary products that support patient dignity and reduce physical strain. Relief Peep is designed to be installed in these environments.',
  },
  {
    id: 'Home',
    title: 'Home',
    body: 'Thoughtful design is not only for people with specific medical needs. A more comfortable toilet serves everyone — including older adults, pregnant women and anyone who spends time in the bathroom every day.',
  },
];

export default function WhoIsItFor({ hideHeader = false }) {
  return (
    <section
      aria-labelledby="who-heading"
      className="section-padding bg-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        {/* Header */}
        {!hideHeader && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
            <div className="lg:col-span-4">
              <p className="text-label text-[#6F746E]">
                Applications
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2
                id="who-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#171817] leading-tight max-w-xl"
              >
                Designed for specific needs. Useful far beyond them.
              </h2>
            </div>
          </div>
        )}

        {/* Audience Rows */}
        <div className="border-t border-[#D9D8D2]">
          {AUDIENCES.map((audience, i) => (
            <div
              key={audience.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-[#D9D8D2] items-start"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="text-label text-[#6F746E] font-mono shrink-0">
                  0{i + 1}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif text-[#171817] leading-none">
                  {audience.title}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-base text-[#4A4D4A] leading-relaxed max-w-xl">
                  {audience.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-16 pt-8 border-t border-[#D9D8D2]">
          <p className="text-2xl sm:text-3xl font-serif text-[#6F746E] italic max-w-2xl">
            "Designed for specific needs. Useful far beyond them."
          </p>
        </div>
      </div>
    </section>
  );
}
