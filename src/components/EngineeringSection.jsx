import React, { useState, useEffect } from 'react';
import { Maximize2, X } from 'lucide-react';

const SPECS = [
  { label: 'Installation', value: 'Wall-composed: fixed in wall cavity' },
  { label: 'Materials', value: 'Vitreous china porcelain (seat only), stainless steel structural frame & hydraulic drive' },
  { label: 'Proximity Sensors', value: 'Automated 1 foot (30 cm) proximity seat pull-out' },
  { label: 'Seat Geometry', value: 'Medically proven 35° butt-to-seat angle for painless waste removal' },
  { label: 'Self-Cleaning Vapour', value: 'High-temp vaporized carbonates & organic acids (anti-stain condensation)' },
  { label: 'Cleaning Frequency', value: 'Dual-stage: 1) Capacity limit exceeded (user/default set) & 2) Post-use exit' },
  { label: 'Manual Control', value: 'One-press manual cleaning override' },
  { label: 'Environments', value: 'Residential, Healthcare, Institutional' },
  { label: 'Standard Plumbing', value: 'Compatible with Indian & international wall cavity fittings' },
];

const LAYERS = [
  { label: 'Form', desc: 'Vitreous china porcelain for seat only; hydraulics and steel chassis for structural mobility.' },
  { label: 'Support', desc: 'Medically proven 35° butt-to-seat ergonomic support frame.' },
  { label: 'Chassis', desc: 'Wall-composed motorised hydraulic chassis with 1 ft proximity extension sensor.' },
  { label: 'Sanitation', desc: 'Dual-stage high-temp organic acid & carbonate vapour self-cleaning unit + manual press button.' },
];

export default function EngineeringSection({ onOpenEnquire, hideHeader = false }) {
  const [enlargedView, setEnlargedView] = useState(null); // 'image' | 'blueprint' | null

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setEnlargedView(null);
    };
    if (enlargedView) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [enlargedView]);

  return (
    <section
      aria-labelledby="engineering-heading"
      className="section-padding bg-[#F7F6F2] border-t border-[#D9D8D2]"
    >
      <div className="container-editorial">
        {/* Header */}
        {!hideHeader && (
          <div className="mb-16">
            <p className="text-label text-[#2D4436] font-bold mb-4">
              Engineering
            </p>
            <h2
              id="engineering-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#171817] leading-tight max-w-xl font-normal"
            >
              Product documentation and technical reference.
            </h2>
          </div>
        )}

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left — Assembly Schematic */}
          <div className="lg:col-span-6">
            <p className="text-label text-[#171817] font-bold mb-6">
              Assembly Layers
            </p>

            {/* Interactive Engineering Image & Assembly Blueprint */}
            <div className="border border-[#D9D8D2] bg-white p-6 mb-6 rounded-sm space-y-6 relative shadow-xs">
              {/* Product Engineering Render Image */}
              <div className="relative bg-[#F7F6F2] border border-[#E8E5DE] rounded-sm overflow-hidden group">
                <img
                  src="/assets/relief_peep_engineering.png"
                  alt="Relief Peep wall-composed hydraulic and china seat engineering assembly"
                  className="w-full h-64 sm:h-72 object-cover object-center block group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-[#171817] text-[#FFFFFF] text-[0.625rem] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-xs shadow-sm">
                  Assembly View • Wall Cavity Retractable
                </div>

                {/* Enlarge Button */}
                <button
                  onClick={() => setEnlargedView('image')}
                  className="absolute bottom-3 right-3 p-2 bg-[#171817] hover:bg-[#2D4436] text-[#FFFFFF] rounded-xs transition-all shadow-md cursor-pointer focus:outline-none flex items-center gap-1.5 px-3 py-1.5 text-[0.6875rem] font-mono uppercase tracking-wider font-bold"
                  aria-label="Enlarge image to full desktop view"
                  title="Click to open full desktop view"
                >
                  <Maximize2 size={13} aria-hidden />
                  <span>Enlarge View</span>
                </button>
              </div>

              {/* Exploded Engineering Layer Blueprint SVG */}
              <div className="relative pt-2">
                <button
                  onClick={() => setEnlargedView('blueprint')}
                  className="absolute top-0 right-0 p-1.5 bg-[#171817] hover:bg-[#2D4436] text-[#FFFFFF] border border-[#171817] rounded-xs transition-colors text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                  title="Enlarge Blueprint"
                  aria-label="Enlarge technical blueprint"
                >
                  <Maximize2 size={12} />
                  <span>Expand Blueprint</span>
                </button>

                <svg
                  viewBox="0 0 400 240"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto max-w-[360px] mx-auto block mt-6"
                  aria-label="Technical exploded blueprint of Relief Peep assembly layers"
                  role="img"
                >
                  {/* Background Grid Lines */}
                  <path d="M20 30 H380 M20 90 H380 M20 150 H380 M20 210 H380" stroke="#E8E5DE" strokeWidth="1" strokeDasharray="4 4" />
                  <path d="M60 10 V230 M180 10 V230 M300 10 V230" stroke="#E8E5DE" strokeWidth="1" strokeDasharray="4 4" />

                  {[
                    { y: 35, label: '01. FORM', title: 'Vitreous China Seat', desc: 'Porcelain for seat surface only', bgColor: '#171817', textColor: '#FFFFFF', width: 135 },
                    { y: 95, label: '02. SUPPORT', title: '35° Steel Ergonomic Frame', desc: 'Medically proven angle spine', bgColor: '#2D4436', textColor: '#FFFFFF', width: 145 },
                    { y: 155, label: '03. CHASSIS', title: 'Hydraulic Wall Drive & Steel', desc: '1 ft proximity sensor mobility', bgColor: '#171817', textColor: '#FFFFFF', width: 155 },
                    { y: 215, label: '04. SANITATION', title: 'Vapour Self-Cleaning Unit', desc: 'Dual-stage condensation & manual button', bgColor: '#2D4436', textColor: '#FFFFFF', width: 165 },
                  ].map(({ y, label, title, desc, bgColor, textColor, width }) => (
                    <g key={label}>
                      {/* Layer Component Pill Box */}
                      <rect
                        x={20}
                        y={y - 14}
                        width={width}
                        height={28}
                        fill={bgColor}
                        rx="3"
                      />
                      <text
                        x={30}
                        y={y + 4}
                        fill={textColor}
                        fontSize="9"
                        fontFamily="Inter, sans-serif"
                        fontWeight="700"
                        letterSpacing="1"
                      >
                        {label}
                      </text>

                      {/* Connecting Dashed Assembly Line */}
                      <line
                        x1={20 + width}
                        y1={y}
                        x2={210}
                        y2={y}
                        stroke="#2D4436"
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                      />
                      <circle cx={210} cy={y} r="3" fill="#2D4436" />

                      {/* Callout Detail Text */}
                      <text x={222} y={y - 2} fill="#171817" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="700">
                        {title}
                      </text>
                      <text x={222} y={y + 10} fill="#333333" fontSize="9" fontFamily="Inter, sans-serif" fontWeight="500">
                        {desc}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <p className="text-[0.6875rem] text-[#171817] font-medium italic text-center border-t border-[#E8E5DE] pt-3">
                Exploded assembly schematic highlighting vitreous china seat, hydraulic steel chassis, 35° frame & vapour unit. Click enlarge for full desktop view.
              </p>
            </div>

            <div className="border-t border-[#D9D8D2]">
              {LAYERS.map(({ label, desc }) => (
                <div
                  key={label}
                  className="flex flex-col sm:flex-row gap-2 sm:gap-6 py-4 border-b border-[#D9D8D2]"
                >
                  <span className="text-label text-[#2D4436] font-bold sm:w-24 shrink-0">
                    {label}
                  </span>
                  <p className="text-sm text-[#171817] font-medium leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Specifications Table */}
          <div className="lg:col-span-6">
            <p className="text-label text-[#171817] font-bold mb-6">
              Specifications
            </p>

            <div className="border-t border-[#D9D8D2]">
              {SPECS.map(({ label, value }) => (
                <div
                  key={label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 py-4 border-b border-[#D9D8D2] hover:bg-white/60 px-2 transition-colors"
                >
                  <span className="sm:col-span-5 text-xs font-bold uppercase tracking-wider text-[#171817]">
                    {label}
                  </span>
                  <span className="sm:col-span-7 text-sm text-[#171817] font-medium">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#2D4436] font-medium italic mt-6">
              Specifications represent current design intent and are subject to revision during development.
            </p>

            <div className="mt-8">
              <button
                onClick={() => onOpenEnquire('specs')}
                className="btn-primary"
              >
                Request Full Specifications
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full Desktop Screen Lightbox Modal */}
      {enlargedView && (
        <div
          className="fixed inset-0 z-[100] bg-[#171817]/96 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 animate-fade-in"
          onClick={() => setEnlargedView(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged Engineering View"
        >
          {/* Top Header Bar */}
          <div
            className="flex items-center justify-between border-b border-[#3A3A38] pb-4 max-w-7xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="text-label text-[#A0C1A0] font-mono font-bold">ASSEMBLY SPECIFICATION</span>
              <span className="text-[#6F746E] hidden sm:inline">•</span>
              <h3 className="text-base sm:text-xl font-serif text-[#FFFFFF] font-normal">
                {enlargedView === 'image' ? 'Wall Cavity Retractable Assembly Render' : 'Exploded Technical Layer Blueprint'}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setEnlargedView(enlargedView === 'image' ? 'blueprint' : 'image')}
                className="px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider font-bold text-[#FFFFFF] bg-white/10 hover:bg-white/20 border border-white/30 rounded-xs transition-colors cursor-pointer"
              >
                Switch to {enlargedView === 'image' ? 'Blueprint Schematic' : '3D Render'}
              </button>
              <button
                onClick={() => setEnlargedView(null)}
                className="p-2 text-[#F7F6F2] hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                aria-label="Close enlarged desktop view"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Center Content View Area */}
          <div
            className="flex-1 flex items-center justify-center p-2 sm:p-6 max-w-7xl w-full mx-auto my-auto overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {enlargedView === 'image' ? (
              <div className="relative max-h-[75vh] w-full flex items-center justify-center">
                <img
                  src="/assets/relief_peep_engineering.png"
                  alt="Enlarged Relief Peep engineering assembly render"
                  className="max-h-[75vh] max-w-full object-contain rounded-sm border border-[#3A3A38] shadow-2xl"
                />
              </div>
            ) : (
              <div className="bg-[#FAF9F5] p-6 sm:p-10 rounded-sm max-w-5xl w-full max-h-[75vh] overflow-auto shadow-2xl border border-[#D9D8D2]">
                <div className="flex items-center justify-between border-b border-[#D9D8D2] pb-4 mb-6">
                  <div>
                    <p className="text-label text-[#2D4436] font-bold">Relief Peep • Architectural Blueprint</p>
                    <h4 className="text-2xl sm:text-3xl font-serif text-[#171817]">Exploded Assembly Layers</h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#171817] bg-[#E8E5DE] px-3 py-1 rounded-xs">
                    SCALE 1:1 • CAD ARCHITECTURE
                  </span>
                </div>

                <svg
                  viewBox="0 0 500 280"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto block"
                >
                  <path d="M20 35 H480 M20 105 H480 M20 175 H480 M20 245 H480" stroke="#E8E5DE" strokeWidth="1" strokeDasharray="4 4" />
                  <path d="M80 10 V270 M230 10 V270 M380 10 V270" stroke="#E8E5DE" strokeWidth="1" strokeDasharray="4 4" />

                  {[
                    { y: 40, label: '01. FORM', title: 'Vitreous China Seat', desc: 'Vitreous china porcelain for seat surface only', bgColor: '#171817', textColor: '#FFFFFF', width: 165 },
                    { y: 110, label: '02. SUPPORT', title: '35° Medically Proven Steel Frame', desc: 'Ergonomic angle spine for painless waste removal', bgColor: '#2D4436', textColor: '#FFFFFF', width: 175 },
                    { y: 180, label: '03. CHASSIS', title: 'Hydraulic Wall Drive & Steel Structure', desc: 'Fixed in wall cavity with 1 ft proximity sensor auto pull-out', bgColor: '#171817', textColor: '#FFFFFF', width: 185 },
                    { y: 250, label: '04. SANITATION', title: 'Vapour Self-Cleaning Sanitation Unit', desc: 'Dual-stage high-temp organic acid/carbonate condensation + manual press', bgColor: '#2D4436', textColor: '#FFFFFF', width: 195 },
                  ].map(({ y, label, title, desc, bgColor, textColor, width }) => (
                    <g key={label}>
                      <rect x={20} y={y - 16} width={width} height={32} fill={bgColor} rx="4" />
                      <text x={32} y={y + 4} fill={textColor} fontSize="10" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="1">
                        {label}
                      </text>
                      <line x1={20 + width} y1={y} x2={270} y2={y} stroke="#2D4436" strokeWidth="1.5" strokeDasharray="3 3" />
                      <circle cx={270} cy={y} r="3.5" fill="#2D4436" />
                      <text x={284} y={y - 3} fill="#171817" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="700">
                        {title}
                      </text>
                      <text x={284} y={y + 11} fill="#2A2A2A" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="500">
                        {desc}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            )}
          </div>

          {/* Footer Controls & Instructions */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between border-t border-[#3A3A38] pt-4 max-w-7xl w-full mx-auto text-xs text-[#E8E5DE] gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-mono text-center sm:text-left text-[#F7F6F2] font-medium">
              China Seat (Porcelain) • Steel Frame (35°) • Hydraulic Wall Cavity Chassis • Dual Vapour Clean
            </p>
            <div className="flex items-center gap-4">
              <span className="hidden md:inline text-[#A0C1A0] font-semibold">Press Esc or click outside to close</span>
              <button
                onClick={() => setEnlargedView(null)}
                className="btn-primary !py-1 !px-4 text-[0.6875rem] font-bold"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
