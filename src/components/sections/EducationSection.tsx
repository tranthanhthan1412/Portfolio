import React from 'react';
import { GraduationCap, Award, BookOpen, CheckCircle } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export const EducationSection: React.FC = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-16 md:py-24 border-t border-[#1E293B]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
            <GraduationCap size={14} />
            <span>Nền tảng học thuật</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Học vấn
          </h2>
          <p className="text-[#94A3B8] max-w-2xl text-base">
            Quá trình học tập và rèn luyện kiến thức chuyên ngành tại trường đại học.
          </p>
        </div>

        {/* EducationSection Highlight Card */}
        <div className="rounded-2xl bg-[#131B2A] border border-[#1E293B] p-6 sm:p-8 hover:border-[#38BDF8]/40 transition-all duration-300">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#0B0F17] border border-[#1E293B] text-[#38BDF8] flex items-center justify-center shrink-0">
                <BookOpen size={24} />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {education.school}
                </h3>
                <div className="text-sm font-medium text-[#38BDF8]">
                  Ngành: {education.major}
                </div>
                <div className="text-xs text-[#94A3B8] font-mono">
                  Trạng thái: {education.currentYear}
                </div>
              </div>
            </div>

            {/* GPA Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#0B0F17] border border-[#38BDF8]/30 self-start">
              <Award size={18} className="text-[#38BDF8]" />
              <div>
                <div className="text-[10px] uppercase font-mono text-[#94A3B8]">Điểm GPA tích lũy</div>
                <div className="text-base font-bold text-white font-mono">
                  {education.gpa}
                </div>
              </div>
            </div>
          </div>

          {/* Academic Focus Highlights */}
          {education.highlights && education.highlights.length > 0 && (
            <div className="mt-8 pt-6 border-t border-[#1E293B]/70 space-y-3">
              <div className="text-xs font-mono uppercase text-[#64748B] tracking-wider">
                Điểm nổi bật trong quá trình học tập:
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {education.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#CBD5E1]">
                    <CheckCircle size={15} className="text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
