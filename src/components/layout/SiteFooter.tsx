import React from 'react';
import { ArrowUp, Code2 } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export const SiteFooter: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#1E293B] bg-[#080C13] py-12 text-[#94A3B8] text-xs sm:text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand / Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2 text-white font-mono font-bold">
            <div className="w-6 h-6 rounded bg-[#131B2A] border border-[#38BDF8]/40 flex items-center justify-center text-[#38BDF8]">
              <Code2 size={14} />
            </div>
            <span>{portfolioData.personal.shortName}</span>
          </div>
          <span className="hidden sm:inline text-[#64748B]">•</span>
          <span>
            © {currentYear} {portfolioData.personal.fullName}. Xây dựng với React, TypeScript &amp; Tailwind CSS.
          </span>
        </div>

        {/* Back to top button */}
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#131B2A] hover:bg-[#1E293B] text-[#CBD5E1] hover:text-[#38BDF8] border border-[#1E293B] hover:border-[#38BDF8]/40 transition-colors focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
          aria-label="Cuộn về đầu trang"
        >
          <span>Lên đầu trang</span>
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
};
