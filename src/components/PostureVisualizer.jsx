import React from 'react';

export default function PostureVisualizer() {
  return (
    <section
      aria-labelledby="posture-heading"
      className="section-padding bg-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-label text-[#2D4436] font-bold mb-6">
              Design Rationale
            </p>
            <h2
              id="posture-heading"
              className="text-3xl sm:text-4xl font-serif text-[#171817] leading-tight mb-6 max-w-md font-normal"
            >
              Medically Proven 35° Seat Geometry.
            </h2>
            <p className="text-base text-[#171817] leading-relaxed mb-8 font-medium">
              Standard toilets force a 90° posture that causes strain. Relief Peep incorporates a medically proven 35° butt-to-seat angle—a precise design specification that aligns the body naturally for proper, effortless, and painless waste removal.
            </p>
            <div className="p-6 border border-[#2D4436]/40 bg-[#2D4436]/10 rounded-sm">
              <p className="text-label text-[#2D4436] font-bold mb-2">
                Medically Proven Design Specification
              </p>
              <p className="text-xs text-[#171817] leading-relaxed font-semibold">
                The 35° butt-to-seat incline is medically proven to relax the puborectalis muscle, eliminating anorectal blockage and ensuring smooth, painless waste removal.
              </p>
            </div>
          </div>

          {/* Right Column — Comparison Diagrams */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#D9D8D2] border border-[#D9D8D2]">
              {/* Conventional */}
              <div className="bg-[#F7F6F2] p-8">
                <p className="text-label text-[#171817] font-bold mb-6">
                  Conventional Seating
                </p>

                <div className="h-44 flex items-center justify-center mb-6">
                  <svg
                    viewBox="0 0 140 140"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-32 h-32"
                    aria-label="Conventional 90 degree seating posture diagram"
                    role="img"
                  >
                    <line x1="10" y1="120" x2="130" y2="120" stroke="#D9D8D2" strokeWidth="2"/>
                    <rect x="45" y="90" width="50" height="15" fill="#D9D8D2" rx="2"/>
                    <line x1="70" y1="90" x2="70" y2="25" stroke="#171817" strokeWidth="2.5"/>
                    <circle cx="70" cy="20" r="10" fill="#6F746E"/>
                    <path d="M70 50 L100 50 L100 120" stroke="#6F746E" strokeWidth="2" strokeDasharray="3 3"/>
                    <text x="80" y="80" fill="#171817" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="700">90°</text>
                  </svg>
                </div>

                <ul className="space-y-3">
                  {['Fixed 90° seated angle', 'Generalised flat seat', 'Postural strain & forced pressure'].map(item => (
                    <li key={item} className="text-xs text-[#171817] font-medium flex items-center gap-3">
                      <span className="w-3 h-[1.5px] bg-[#171817] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Relief Peep */}
              <div className="bg-white p-8">
                <p className="text-label text-[#2D4436] font-bold mb-6">
                  Relief Peep Posture
                </p>

                <div className="h-44 flex items-center justify-center mb-6">
                  <svg
                    viewBox="0 0 140 140"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-32 h-32"
                    aria-label="Relief Peep modified posture angle diagram"
                    role="img"
                  >
                    <line x1="10" y1="120" x2="130" y2="120" stroke="#D9D8D2" strokeWidth="2"/>
                    <g transform="rotate(-35 70 90)">
                      <rect x="45" y="90" width="50" height="15" fill="#2D4436" rx="2"/>
                    </g>
                    <line x1="70" y1="90" x2="95" y2="30" stroke="#171817" strokeWidth="2.5"/>
                    <circle cx="98" cy="22" r="10" fill="#2D4436"/>
                    <path d="M82 60 L110 80 L110 120" stroke="#2D4436" strokeWidth="2" strokeDasharray="3 3"/>
                    <text x="82" y="105" fill="#2D4436" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="800">35°</text>
                  </svg>
                </div>

                <ul className="space-y-3">
                  {['Medically proven 35° butt-to-seat angle', 'Proper & painless waste removal', 'Zero rectal obstruction'].map(item => (
                    <li key={item} className="text-xs text-[#171817] font-bold flex items-center gap-3">
                      <span className="w-3 h-[1.5px] bg-[#2D4436] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="text-[0.6875rem] text-[#171817] font-medium italic mt-4">
              Diagrams are schematic representations illustrating the postural design rationale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
