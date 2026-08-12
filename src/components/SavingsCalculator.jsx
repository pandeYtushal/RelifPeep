import React, { useState } from 'react';

export default function SavingsCalculator() {
  const [units, setUnits] = useState(10); // number of units (hospitals or home)

  // Calculations in Indian Rupees (₹)
  const chemicalLitersSaved = units * 45; // 45L chemical cleaners saved per unit per year
  const waterLitersSaved = units * 4700; // 4,700 Liters saved per year via vortex rinse
  const maintenanceRupeesSaved = units * 18500; // ₹18,500 saved per fixture per year in India

  // Format INR in Lakhs / Crores
  const formatInr = (num) => {
    if (num >= 10000000) {
      return `₹${(num / 10000000).toFixed(2)} Cr`;
    }
    if (num >= 100000) {
      return `₹${(num / 100000).toFixed(2)} Lakh`;
    }
    return `₹${num.toLocaleString('en-IN')}`;
  };

  return (
    <div className="bg-[#2D4436] text-[#FAF9F5] rounded-3xl p-8 sm:p-12 shadow-xl max-w-5xl mx-auto my-14">
      <div className="max-w-3xl mb-8">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#7C927C] bg-white/10 px-3 py-1 rounded-full inline-block mb-3">
          Hospital & Institutional Sustainability Calculator
        </span>
        <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white">
          Organic Vapor Self-Cleaning Savings Calculator (INR)
        </h3>
        <p className="text-sm text-white/80 mt-2">
          Calculate annual chemical reduction, municipal water conservation, and janitorial ROI achieved across hospital wards and housing projects.
        </p>
      </div>

      {/* Input Slider */}
      <div className="bg-white/10 p-6 rounded-2xl border border-white/10 mb-8">
        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider mb-2">
          <span>Number of Toilet Installations</span>
          <span className="text-[#C69B68] text-lg font-serif">{units} Fixtures</span>
        </div>
        <input
          type="range"
          min="1"
          max="100"
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
          className="w-full h-3 bg-black/40 rounded-lg appearance-none cursor-pointer accent-[#C69B68]"
        />
        <div className="flex justify-between text-[10px] text-white/60 font-mono mt-1">
          <span>1 Unit (Home)</span>
          <span>25 Units (City Clinic)</span>
          <span>100 Units (Hospital Wards)</span>
        </div>
      </div>

      {/* Real-time Calculation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center">
          <span className="text-[10px] uppercase font-bold tracking-wider text-[#7C927C] block mb-1">
            Chemical Cleaners Saved
          </span>
          <span className="font-serif text-3xl font-bold text-[#C69B68] block mb-1">
            {chemicalLitersSaved.toLocaleString('en-IN')} L / yr
          </span>
          <span className="text-[11px] text-white/70">
            Harmful bleaches & acids eliminated
          </span>
        </div>

        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center">
          <span className="text-[10px] uppercase font-bold tracking-wider text-[#7C927C] block mb-1">
            Water Conserved
          </span>
          <span className="font-serif text-3xl font-bold text-[#FAF9F5] block mb-1">
            {waterLitersSaved.toLocaleString('en-IN')} L / yr
          </span>
          <span className="text-[11px] text-white/70">
            Reduced dual-flush consumption
          </span>
        </div>

        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center">
          <span className="text-[10px] uppercase font-bold tracking-wider text-[#7C927C] block mb-1">
            Annual Maintenance Savings (INR)
          </span>
          <span className="font-serif text-3xl font-bold text-[#C69B68] block mb-1">
            {formatInr(maintenanceRupeesSaved)} / yr
          </span>
          <span className="text-[11px] text-white/70">
            Lower janitorial & chemical expenses
          </span>
        </div>
      </div>
    </div>
  );
}
