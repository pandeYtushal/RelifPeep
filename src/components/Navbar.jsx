import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X, Search } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Product', to: '/product' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Why Relief', to: '/why-relief' },
  { label: "Who It's For", to: '/who-its-for' },
  { label: 'Engineering', to: '/engineering' },
  { label: 'Impact', to: '/impact' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const SEARCH_DATABASE = [
  { id: '1', title: 'Wall-Composed Cavity System', category: 'Specification', desc: 'Concealed motorized chassis fixed inside wall cavity. Retracts flush when not in use.', to: '/product' },
  { id: '2', title: '1-Foot Proximity Sensor Auto Extension', category: 'Sensor', desc: 'Integrated proximity sensors automatically pull out the seat when user reaches 1 foot close.', to: '/how-it-works' },
  { id: '3', title: 'Medically Proven 35° Seat Geometry', category: 'Posture', desc: '35° butt-to-seat angle specification for natural alignment and painless waste removal.', to: '/product' },
  { id: '4', title: 'Dual-Stage Vapour Self-Cleaning', category: 'Self-Cleaning', desc: 'High-temp vaporized carbonates and organic acids condense to resist stain accumulation.', to: '/product' },
  { id: '5', title: 'Two Cleaning Cycles (Reach Limit & Post-Use)', category: 'Self-Cleaning', desc: 'Cleans twice: when pot exceeds reach limit (user/default set) and after user exit.', to: '/engineering' },
  { id: '6', title: 'One-Press Manual Cleaning Button', category: 'Control', desc: 'Manual sanitation override can be triggered anytime with a single button press.', to: '/how-it-works' },
  { id: '7', title: 'Vitreous China Seat Surface', category: 'Material', desc: 'Porcelain used exclusively for the seat surface for tactile comfort and hygiene.', to: '/engineering' },
  { id: '8', title: 'Stainless Steel Frame & Hydraulic Drive', category: 'Material', desc: 'Heavy-duty steel structural spine and hydraulic drive mechanism for wall mobility.', to: '/engineering' },
  { id: '9', title: 'Make in India & Indian Plumbing Standard', category: 'Manufacture', desc: 'Designed and manufactured in India, compatible with standard Indian wall cavity fittings.', to: '/about' },
  { id: '10', title: 'Healthcare & Hospital Application', category: 'Use Case', desc: 'Suitable for post-surgical recovery, assisted living, and institutional wards.', to: '/who-its-for' },
];

export default function Navbar({ onOpenEnquire }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
  }, [location.pathname]);

  // Ctrl + K keyboard shortcut to open search modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const categories = ['All', 'Specification', 'Posture', 'Self-Cleaning', 'Material', 'Sensor'];

  const filteredResults = SEARCH_DATABASE.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery = !q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const handleSelectResult = (to) => {
    setSearchOpen(false);
    setSearchQuery('');
    navigate(to);
    window.scrollTo(0, 0);
  };

  return (
    <>
      {/* Luxury Monograph Architectural Header */}
      <header
        role="banner"
        className={`site-header fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'is-scrolled py-1' : ''
          }`}
      >
        {/* Tier 1: Monogram Emblem, Brand Title, Live Status & Primary Actions */}
        <div className={`px-4 sm:px-6 md:px-8 transition-all duration-300 ${scrolled ? 'py-2' : 'py-3.5'}`}>
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

            {/* Wordmark with Brand Emblem */}
            <Link
              to="/"
              onClick={() => window.scrollTo(0, 0)}
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="Relief Peep — Home"
            >
              <div className="w-8 h-8 rounded-none bg-[#171817] text-[#F7F6F2] font-serif text-sm font-normal tracking-tighter flex items-center justify-center border border-[#2D4436]/50 shadow-xs group-hover:scale-105 transition-transform">
                RP
              </div>
              <span className="brand-mark tracking-tight text-[#171817] group-hover:opacity-80 transition-opacity">
                Relief Peep
              </span>
            </Link>

            {/* Actions: Search & Enquire */}
            <div className="flex items-center gap-2.5">
              {/* Quick Spec Search Trigger */}
              <button
                onClick={() => setSearchOpen(true)}
                className="px-3 py-1.5 border border-[#D9D8D2] hover:border-[#171817] bg-white text-[#171817] hover:bg-[#F7F6F2] transition-colors rounded-full text-[0.6875rem] font-mono font-bold flex items-center gap-2 cursor-pointer shadow-2xs"
                aria-label="Open spec search"
                title="Search specifications & features (Ctrl+K)"
              >
                <Search size={13} className="text-[#2D4436]" />
                <span className="hidden sm:inline">Search Specs</span>
                <span className="text-[0.625rem] bg-[#F7F6F2] px-1.5 py-0.5 border border-[#D9D8D2] text-[#171817] font-bold rounded-full hidden md:inline">Ctrl+K</span>
              </button>

              {/* Primary CTA */}
              <button
                onClick={() => onOpenEnquire('general')}
                className="btn-primary !py-1.5 !px-4 text-[0.6875rem] !rounded-full shadow-xs"
                aria-label="Open enquiry form"
              >
                <span>Enquire</span>
                <ArrowUpRight size={13} aria-hidden />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden p-2 text-[#171817] hover:bg-black/5 rounded-full transition-colors focus:outline-none"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Tier 2: Dedicated Luxury Navigation Strip */}
        <div className={`border-t border-[#D9D8D2] px-4 sm:px-6 md:px-8 hidden lg:block transition-all duration-300 ${scrolled ? 'py-1.5 bg-[#FAF9F5]/90' : 'py-2'}`}>
          <div className="max-w-7xl mx-auto flex items-center justify-center">
            <div className="flex items-center justify-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-0.5 w-full">
              {NAV_LINKS.map(({ label, to }) => {
                const active = location.pathname === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => window.scrollTo(0, 0)}
                    className={`text-[0.6875rem] font-mono uppercase tracking-wider transition-all duration-200 py-1.5 px-3.5 flex items-center justify-center ${
                      active
                        ? 'nav-pill-active font-bold'
                        : 'text-[#171817] font-medium nav-pill-hover'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <span className="font-sans">{label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Quick Spec Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[110] bg-[#171817]/85 backdrop-blur-md flex items-start justify-center p-4 sm:p-6 pt-16 md:pt-24 animate-fade-in"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Quick Spec & Feature Search"
        >
          <div
            className="bg-[#FAF9F5] w-full max-w-2xl border border-[#D9D8D2] shadow-2xl rounded-sm overflow-hidden flex flex-col max-h-[80vh]"
            onClick={e => e.stopPropagation()}
          >
            {/* Top Search Bar Input */}
            <div className="p-4 border-b border-[#D9D8D2] bg-white flex items-center gap-3">
              <Search size={18} className="text-[#2D4436] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search specs, 35° seat geometry, vapour self-cleaning, wall cavity, materials..."
                className="w-full bg-transparent text-[#171817] placeholder-[#6F746E] text-sm focus:outline-none font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-mono text-[#6F746E] hover:text-[#171817] px-2 cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => setSearchOpen(false)}
                className="p-1 text-[#6F746E] hover:text-[#171817] rounded-full cursor-pointer"
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </div>

            {/* Quick Category Filter Pills */}
            <div className="px-4 py-3 bg-[#F7F6F2] border-b border-[#D9D8D2] flex items-center gap-2 overflow-x-auto scrollbar-none">
              <span className="text-[0.625rem] font-mono uppercase tracking-wider text-[#171817] font-bold shrink-0 mr-1">Filter:</span>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-full text-[0.6875rem] font-mono uppercase tracking-wider font-bold transition-colors shrink-0 cursor-pointer ${selectedCategory === cat
                      ? 'bg-[#171817] text-white'
                      : 'bg-white text-[#171817] border border-[#D9D8D2] hover:border-[#171817]'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Results List */}
            <div className="p-4 overflow-y-auto space-y-2 flex-1">
              {filteredResults.length > 0 ? (
                filteredResults.map(item => (
                  <div
                    key={item.id}
                    onClick={() => handleSelectResult(item.to)}
                    className="p-3.5 bg-white hover:bg-[#2D4436]/5 border border-[#E8E5DE] hover:border-[#2D4436] rounded-xs transition-colors cursor-pointer group flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[0.625rem] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-[#2D4436]/10 text-[#2D4436] rounded-xs">
                          {item.category}
                        </span>
                        <h4 className="text-sm font-semibold text-[#171817] group-hover:text-[#2D4436] transition-colors">
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-xs text-[#171817] font-medium leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <ArrowUpRight size={14} className="text-[#6F746E] group-hover:text-[#2D4436] shrink-0 mt-1 transition-colors" />
                  </div>
                ))
              ) : (
                <div className="py-12 text-center">
                  <p className="text-sm font-medium text-[#171817]">No specification matching "{searchQuery}"</p>
                  <p className="text-xs text-[#6F746E] mt-1">Try searching for "35°", "vapour", "wall cavity", "sensors", or "china seat"</p>
                </div>
              )}
            </div>

            {/* Footer Hint */}
            <div className="px-4 py-2.5 bg-[#F7F6F2] border-t border-[#D9D8D2] flex items-center justify-between text-[0.6875rem] text-[#6F746E] font-mono">
              <span>{filteredResults.length} specifications available</span>
              <span>Press ESC to exit</span>
            </div>
          </div>
        </div>
      )}

      {/* Redesigned Mobile Monograph Drawer */}
      {open && (
        <div
          role="dialog"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 bg-[#FAF9F5] flex flex-col pt-24 px-6 pb-8 lg:hidden animate-fade-in"
        >
          <nav className="flex flex-col gap-1.5 overflow-y-auto flex-1 pr-1">
            {NAV_LINKS.map(({ label, to }) => {
              const active = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => { setOpen(false); window.scrollTo(0, 0); }}
                  className={`font-mono text-sm py-3 px-4 rounded-xs border flex items-center justify-between transition-colors ${
                    active
                      ? 'bg-[#171817] text-[#FAF9F5] border-[#171817] font-bold shadow-xs'
                      : 'bg-white text-[#171817] border-[#D9D8D2] hover:bg-[#F7F6F2]'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  <span className="font-sans font-semibold">{label}</span>
                  {active && <span className="text-[0.625rem] uppercase font-bold tracking-widest px-2 py-0.5 bg-[#2D4436] text-white rounded-xs">Active</span>}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-6 flex flex-col gap-3">
            <button
              onClick={() => { setOpen(false); setSearchOpen(true); }}
              className="btn-secondary w-full justify-center !py-3 flex items-center gap-2 text-xs font-mono font-bold !rounded-full"
            >
              <Search size={14} className="text-[#2D4436]" />
              Search Specifications (Ctrl+K)
            </button>
            <button
              onClick={() => { setOpen(false); onOpenEnquire('general'); }}
              className="btn-primary w-full justify-center !py-3.5 !rounded-full"
            >
              Enquire Now
              <ArrowUpRight size={15} aria-hidden />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
