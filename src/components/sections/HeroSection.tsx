import React from 'react';
import { ArrowDown, FileText, Terminal, Sparkles, Mail } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { GithubIcon } from '../SocialIcons';

interface HeroSectionProps {
  onOpenCv?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCv }) => {
  const { personal, social } = portfolioData;

  const handleCvClick = (e: React.MouseEvent) => {
    if (onOpenCv) {
      e.preventDefault();
      onOpenCv();
    }
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Subtle background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#38BDF8]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#131B2A] border border-[#1E293B] text-xs font-mono text-[#38BDF8]">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
              <span>Xin chào, mình là</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                {personal.fullName}
              </h1>
              <div className="text-xl sm:text-2xl font-semibold text-[#38BDF8] flex items-center gap-2.5">
                <span>{personal.role}</span>
              </div>
            </div>

            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl">
              {personal.heroSubtitle}
            </p>

            {/* Call to Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#38BDF8] text-[#0B0F17] font-semibold text-sm hover:bg-[#38BDF8]/90 transition-all shadow-lg shadow-[#38BDF8]/20 focus:outline-none focus:ring-2 focus:ring-[#38BDF8] focus:ring-offset-2 focus:ring-offset-[#0B0F17]"
              >
                <span>Xem dự án</span>
                <ArrowDown size={16} />
              </a>

              {/* CV Button: Open PDF modal or direct PDF link */}
              {personal.cvUrl && (
                <a
                  href={personal.cvUrl}
                  onClick={handleCvClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#131B2A] text-[#F1F5F9] font-medium text-sm border border-[#1E293B] hover:border-[#38BDF8]/60 hover:text-[#38BDF8] transition-all focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                >
                  <FileText size={16} className="text-[#38BDF8]" />
                  <span>Xem CV (PDF)</span>
                </a>
              )}

              {/* Email CTA */}
              {social.email && (
                <a
                  href={`mailto:${social.email}`}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-[#131B2A] text-[#94A3B8] hover:text-white font-medium text-sm border border-[#1E293B] hover:border-[#38BDF8]/40 transition-all focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                  title={`Gửi email đến ${social.email}`}
                >
                  <Mail size={16} className="text-[#38BDF8]" />
                  <span className="hidden sm:inline">Liên hệ email</span>
                </a>
              )}

              {/* GitHub Link */}
              {social.github && (
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#131B2A] text-[#94A3B8] hover:text-[#38BDF8] border border-[#1E293B] hover:border-[#38BDF8]/60 transition-all focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                  aria-label="GitHub Profile của Trần Thanh Thắng"
                  title="Xem GitHub"
                >
                  <GithubIcon size={18} />
                </a>
              )}
            </div>

            {/* Fast Stats / Context pill */}
            <div className="pt-6 border-t border-[#1E293B]/60 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#94A3B8] font-mono">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Sinh viên năm 4 ĐH Văn Hiến</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                <span>GPA 3.33 / 4.0</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                <span>Sẵn sàng thực tập</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-tech Avatar Profile Showcase */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              {/* Outer decorative ambient glows */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#38BDF8]/30 via-indigo-500/20 to-emerald-500/20 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition duration-500" />
              
              {/* Secondary tilt backdrop frame */}
              <div className="absolute inset-0 rounded-3xl border border-[#38BDF8]/20 bg-[#131B2A]/50 backdrop-blur-sm -rotate-2 pointer-events-none" />

              {/* Main Profile Card Window */}
              <div className="relative z-10 rounded-2xl bg-[#0B0F17]/95 border border-[#1E293B] hover:border-[#38BDF8]/50 shadow-2xl p-4 sm:p-5 transition-all duration-300">
                {/* Console Bar Header */}
                <div className="flex items-center justify-between border-b border-[#1E293B] pb-3 mb-4 text-xs font-mono text-[#94A3B8]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="text-[11px] text-[#38BDF8] flex items-center gap-1.5">
                    <Terminal size={12} />
                    thang.dev
                  </span>
                </div>

                {/* Avatar Portrait Photo Frame */}
                <div className="relative rounded-xl overflow-hidden border border-[#1E293B] group">
                  <img
                    src={personal.avatarUrl || `${import.meta.env.BASE_URL}assets/profile.jpg`}
                    alt={personal.fullName}
                    className="w-full aspect-square object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Gradient shadow overlay on bottom of image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-transparent opacity-80" />

                  {/* Top-Right Status Badge */}
                  <div className="absolute top-3 right-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B0F17]/90 backdrop-blur-md border border-emerald-500/40 text-[11px] font-mono text-emerald-400 shadow-lg">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Sẵn sàng thực tập</span>
                    </div>
                  </div>

                  {/* Bottom Image Overlay Label */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <div>
                      <div className="text-base sm:text-lg font-bold tracking-tight">
                        {personal.fullName}
                      </div>
                      <div className="text-xs text-[#38BDF8] font-mono">
                        {personal.role}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tech Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {['Node.js', 'Express', 'PHP 8', 'React', 'MongoDB', 'MySQL'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-[#131B2A] text-[#94A3B8] border border-[#1E293B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Card Quick Action Bar */}
                <div className="mt-4 pt-3 border-t border-[#1E293B] flex items-center justify-between text-xs font-mono">
                  {personal.cvUrl ? (
                    <button
                      type="button"
                      onClick={handleCvClick}
                      className="inline-flex items-center gap-1.5 text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                    >
                      <FileText size={13} />
                      <span>Xem file CV (PDF)</span>
                    </button>
                  ) : (
                    <span className="text-[#64748B]">CV cập nhật</span>
                  )}
                  <span className="text-[#64748B] flex items-center gap-1 text-[11px]">
                    <Sparkles size={11} className="text-amber-400" /> Vũng Tàu • HCM
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
