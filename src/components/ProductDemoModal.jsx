import React, { useState, useEffect } from 'react';
import { X, Play, Pause, Volume2, VolumeX } from 'lucide-react';

export default function ProductDemoModal({ isOpen, onClose }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeSimulation, setActiveSimulation] = useState('pressure'); // 'pressure' | 'water' | 'posture'
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#FAF9F5] rounded-3xl border border-[#DCD8CF] shadow-2xl max-w-4xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Top Navigation */}
        <div className="p-6 bg-white border-b border-[#DCD8CF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#7C927C] animate-ping" />
            <h3 id="demo-modal-title" className="font-serif text-2xl font-bold text-[#171717]">
              Relief Peep — Product Interactive Simulation
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#FAF9F5] text-[#171717] transition-colors"
            aria-label="Close product demo"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Video Simulation Canvas Window */}
        <div className="relative bg-[#171717] flex-1 min-h-[340px] sm:min-h-[420px] flex items-center justify-center overflow-hidden">
          
          {/* Animated Simulation Content Graphic */}
          <div className="relative w-full h-full flex items-center justify-center p-6 text-center">
            
            {activeSimulation === 'pressure' && (
              <div className="relative flex flex-col items-center">
                <img
                  src="/assets/relief_peep_close_up.png"
                  alt="Pressure Distribution Simulation"
                  className={`max-h-[320px] w-auto rounded-2xl object-contain transition-all duration-700 ${
                    isPlaying ? 'scale-102 opacity-95' : 'scale-100 opacity-80'
                  }`}
                />
                {/* Overlay Pressure Map Grid Lines */}
                <div className="absolute inset-0 bg-radial from-emerald-500/20 via-amber-500/10 to-transparent pointer-events-none rounded-2xl flex items-center justify-center">
                  <div className="border border-emerald-400/40 rounded-full w-48 h-48 animate-ping opacity-30" />
                </div>
                <div className="mt-4 glass-nav px-4 py-2 rounded-full border border-white/20 text-white text-xs font-mono">
                  ANATOMICAL PRESSURE RELIEF MAP — 68% LESS LOCAL PRESSURE
                </div>
              </div>
            )}

            {activeSimulation === 'water' && (
              <div className="relative flex flex-col items-center">
                <img
                  src="/assets/relief_peep_engineering.png"
                  alt="Tornado Flush Hygiene Simulation"
                  className="max-h-[320px] w-auto rounded-2xl object-contain"
                />
                <div className="mt-4 glass-nav px-4 py-2 rounded-full border border-white/20 text-white text-xs font-mono">
                  SILVER-ION NANO-GLAZE VORTEX RINSE SIMULATION
                </div>
              </div>
            )}

            {activeSimulation === 'posture' && (
              <div className="relative flex flex-col items-center">
                <img
                  src="/assets/relief_peep_hero.png"
                  alt="Ergonomic Sitting Simulation"
                  className="max-h-[320px] w-auto rounded-2xl object-contain"
                />
                <div className="mt-4 glass-nav px-4 py-2 rounded-full border border-white/20 text-white text-xs font-mono">
                  14° OPTIMIZED PELVIC TILT & THIGH SUPPORT ANGLE
                </div>
              </div>
            )}

            {/* Video Controls Overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-black/60 backdrop-blur-md p-3 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-10 h-10 rounded-full bg-[#2D4436] text-white flex items-center justify-center hover:bg-[#C69B68] transition-colors"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>
                <span className="text-xs text-white/80 font-medium">
                  {isPlaying ? 'Simulation Running...' : 'Simulation Paused'}
                </span>
              </div>

              {/* Simulation Mode Switchers */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setActiveSimulation('pressure')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeSimulation === 'pressure'
                      ? 'bg-[#C69B68] text-white'
                      : 'text-white/70 hover:bg-white/10'
                  }`}
                >
                  Pressure Map
                </button>
                <button
                  onClick={() => setActiveSimulation('water')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeSimulation === 'water'
                      ? 'bg-[#C69B68] text-white'
                      : 'text-white/70 hover:bg-white/10'
                  }`}
                >
                  Hygiene Rinse
                </button>
                <button
                  onClick={() => setActiveSimulation('posture')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeSimulation === 'posture'
                      ? 'bg-[#C69B68] text-white'
                      : 'text-white/70 hover:bg-white/10'
                  }`}
                >
                  Posture Tilt
                </button>
              </div>

              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 text-white/80 hover:text-white"
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
            </div>

          </div>

        </div>

        {/* Modal Footer Description */}
        <div className="p-6 bg-white border-t border-[#DCD8CF] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#171717]/70 font-medium">
            3D Ergonomic Simulation modeled from validated pelvic biomechanics data.
          </p>
          <button
            onClick={onClose}
            className="bg-[#2D4436] text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#19261E] transition-colors"
          >
            Close Simulation
          </button>
        </div>

      </div>
    </div>
  );
}
