import React from 'react';
import { Link } from 'react-router-dom';

const LINKS = [
  { label: 'Product', to: '/product' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Why Relief', to: '/why-relief' },
  { label: "Who It's For", to: '/who-its-for' },
  { label: 'Engineering', to: '/engineering' },
  { label: 'Impact', to: '/impact' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer({ onOpenEnquire }) {
  return (
    <footer
      role="contentinfo"
      className="bg-[#171817] text-[#F7F6F2] border-t border-[#2A2A28] pt-16 pb-12"
    >
      <div className="container-editorial">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#2A2A28]">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <Link
                to="/"
                onClick={() => window.scrollTo(0, 0)}
                className="flex items-center gap-3 group focus:outline-none mb-4"
              >
                <div className="w-8 h-8 rounded-none bg-[#171817] text-[#F7F6F2] font-serif text-sm font-normal tracking-tighter flex items-center justify-center border border-[#2D4436]/50 shadow-xs group-hover:scale-105 transition-transform">
                  RP
                </div>
                <span className="font-serif text-2xl text-[#F7F6F2] group-hover:opacity-80 transition-opacity">
                  Relief Peep
                </span>
              </Link>
              <p className="text-sm text-[#6F746E] leading-relaxed max-w-xs">
                Engineered for Relief.<br />Designed for Everyone.
              </p>
            </div>
            <div className="mt-8">
              <p className="text-label text-[#6F746E]">
                Make in India
              </p>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-4">
            <p className="text-label text-[#6F746E] mb-6">
              Navigation
            </p>
            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
                {LINKS.map(({ label, to }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      onClick={() => window.scrollTo(0, 0)}
                      className="text-sm text-[#6F746E] hover:text-[#F7F6F2] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3">
            <p className="text-label text-[#6F746E] mb-6">
              Contact
            </p>
            <div className="space-y-3 text-sm text-[#6F746E]">
              <p>
                <a
                  href="mailto:hello@reliefpeep.com"
                  className="hover:text-[#F7F6F2] transition-colors"
                >
                  hello@reliefpeep.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+919876543210"
                  className="hover:text-[#F7F6F2] transition-colors"
                >
                  +91 98765 43210
                </a>
              </p>
              <p>India</p>
            </div>

            <div className="mt-6">
              <button
                onClick={() => onOpenEnquire('general')}
                className="btn-secondary !text-[#F7F6F2] !border-[#3A3A38] hover:!border-[#6F746E] !py-2 !px-4 text-[0.6875rem]"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6F746E]">
          <p>© {new Date().getFullYear()} Relief Peep. All rights reserved.</p>
          <p>Engineered in India.</p>
        </div>
      </div>
    </footer>
  );
}
