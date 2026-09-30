import React, { useState, useEffect } from 'react';
import { Menu, X, Code2, FileText } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

interface SiteHeaderProps {
  onOpenCv?: () => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({ onOpenCv }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { name: 'Giới thiệu', href: '#about' },
    { name: 'Kỹ năng', href: '#skills' },
    { name: 'Dự án', href: '#projects' },
    { name: 'Học vấn', href: '#education' },
    { name: 'Liên hệ', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0F17]/95 backdrop-blur-md border-b border-[#1E293B]/80 shadow-lg shadow-black/20'
          : 'bg-[#0B0F17]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 group text-white font-mono text-lg font-bold tracking-tight focus:outline-none focus:ring-2 focus:ring-[#38BDF8] rounded-md px-1 py-1"
          aria-label="Về đầu trang - Thắng.dev"
        >
          {portfolioData.personal.avatarUrl ? (
            <img
              src={portfolioData.personal.avatarUrl}
              alt={portfolioData.personal.fullName}
              className="w-8 h-8 rounded-lg object-cover border border-[#38BDF8]/50 group-hover:border-[#38BDF8] transition-colors"
            />
          ) : (
            <div className="w-8 h-8 rounded-lg bg-[#131B2A] border border-[#38BDF8]/40 flex items-center justify-center text-[#38BDF8] group-hover:border-[#38BDF8] transition-colors">
              <Code2 size={18} />
            </div>
          )}
          <span className="text-[#F1F5F9] group-hover:text-white transition-colors">
            {portfolioData.personal.shortName}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 sm:gap-2" aria-label="Menu chính">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3.5 py-1.5 rounded-md text-sm font-medium text-[#94A3B8] hover:text-[#38BDF8] hover:bg-[#131B2A]/70 transition-all focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            >
              {link.name}
            </a>
          ))}

          {/* Quick CV button in navbar if configured */}
          {portfolioData.personal.cvUrl && (
            <a
              href={portfolioData.personal.cvUrl}
              onClick={(e) => {
                if (onOpenCv) {
                  e.preventDefault();
                  onOpenCv();
                }
              }}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#131B2A] text-[#38BDF8] border border-[#38BDF8]/40 hover:bg-[#38BDF8]/10 hover:border-[#38BDF8] transition-all focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            >
              <FileText size={14} />
              <span>CV (PDF)</span>
            </a>
          )}
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#131B2A] border border-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Đóng menu' : 'Mở menu'}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-[#0B0F17]/98 border-b border-[#1E293B] px-4 pt-2 pb-6 space-y-2 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-1" aria-label="Menu di động">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-2.5 rounded-lg text-base font-medium text-[#F1F5F9] hover:text-[#38BDF8] hover:bg-[#131B2A] transition-colors"
              >
                {link.name}
              </a>
            ))}

            {portfolioData.personal.cvUrl && (
              <a
                href={portfolioData.personal.cvUrl}
                onClick={(e) => {
                  if (onOpenCv) {
                    e.preventDefault();
                    setIsOpen(false);
                    onOpenCv();
                  }
                }}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#131B2A] text-[#38BDF8] border border-[#38BDF8]/40 font-medium hover:bg-[#38BDF8]/15"
              >
                <FileText size={16} />
                <span>Xem CV (PDF) ứng tuyển</span>
              </a>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};
