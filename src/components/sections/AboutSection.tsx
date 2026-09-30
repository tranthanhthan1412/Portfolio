import React from 'react';
import { User, MapPin, Music, HeartHandshake, Compass, GraduationCap, FileText } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

interface AboutSectionProps {
  onOpenCv?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenCv }) => {
  const { personal, education } = portfolioData;

  return (
    <section id="about" className="py-16 md:py-24 border-t border-[#1E293B]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
            <User size={14} />
            <span>Về bản thân</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Giới thiệu
          </h2>
          <p className="text-[#94A3B8] max-w-2xl text-base">
            Tổng quan về định hướng nghề nghiệp, quá trình học tập và sở thích cá nhân.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Bio Text */}
          <div className="lg:col-span-7 space-y-5 text-[#94A3B8] text-base sm:text-lg leading-relaxed">
            <div className="p-6 rounded-2xl bg-[#131B2A] border border-[#1E293B] space-y-4">
              <p>
                {personal.summary}
              </p>
              <p>
                Mục tiêu hiện tại của mình là tìm kiếm cơ hội thực tập vị trí{' '}
                <strong className="text-white font-semibold">{personal.role}</strong> để được cọ xát với quy trình phát triển phần mềm chuẩn mực, học hỏi các kỹ thuật tối ưu mã nguồn từ các anh chị đi trước và đóng góp giá trị cho dự án của doanh nghiệp.
              </p>

              {personal.cvUrl && (
                <div className="pt-2">
                  <a
                    href={personal.cvUrl}
                    onClick={(e) => {
                      if (onOpenCv) {
                        e.preventDefault();
                        onOpenCv();
                      }
                    }}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B0F17] hover:bg-[#1E293B] border border-[#38BDF8]/40 hover:border-[#38BDF8] text-[#38BDF8] text-xs font-semibold transition-all"
                  >
                    <FileText size={15} />
                    <span>Xem hồ sơ ứng tuyển chi tiết (PDF)</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {/* EducationSection Card */}
            <div className="p-5 rounded-xl bg-[#131B2A] border border-[#1E293B] hover:border-[#38BDF8]/40 transition-colors">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-[#0B0F17] text-[#38BDF8] border border-[#1E293B]">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <div className="text-xs font-mono text-[#64748B]">Học vấn & Chuyên ngành</div>
                  <div className="text-sm font-semibold text-white mt-0.5">{education.school}</div>
                  <div className="text-xs text-[#94A3B8] mt-0.5">{education.major} • {education.currentYear}</div>
                  <div className="inline-block mt-2 px-2 py-0.5 rounded text-[11px] font-mono bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20">
                    GPA: {education.gpa}
                  </div>
                </div>
              </div>
            </div>

            {/* Orientation Card */}
            <div className="p-5 rounded-xl bg-[#131B2A] border border-[#1E293B] hover:border-[#38BDF8]/40 transition-colors">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-[#0B0F17] text-[#38BDF8] border border-[#1E293B]">
                  <Compass size={18} />
                </div>
                <div>
                  <div className="text-xs font-mono text-[#64748B]">Định hướng nghề nghiệp</div>
                  <div className="text-sm font-semibold text-white mt-0.5">{personal.role}</div>
                  <div className="text-xs text-[#94A3B8] mt-0.5">Xây dựng API, hệ thống cơ sở dữ liệu và web application</div>
                </div>
              </div>
            </div>

            {/* Origin & Personality */}
            <div className="p-5 rounded-xl bg-[#131B2A] border border-[#1E293B] hover:border-[#38BDF8]/40 transition-colors">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-[#0B0F17] text-[#38BDF8] border border-[#1E293B]">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-xs font-mono text-[#64748B]">Quê quán</div>
                  <div className="text-sm font-semibold text-white mt-0.5">{personal.hometown}</div>
                  <div className="text-xs text-[#94A3B8] mt-1 flex items-center gap-1.5">
                    <HeartHandshake size={13} className="text-[#38BDF8]" />
                    <span>Tính cách: {personal.personality}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hobbies */}
            <div className="p-5 rounded-xl bg-[#131B2A] border border-[#1E293B] hover:border-[#38BDF8]/40 transition-colors">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-[#0B0F17] text-[#38BDF8] border border-[#1E293B]">
                  <Music size={18} />
                </div>
                <div>
                  <div className="text-xs font-mono text-[#64748B]">Sở thích</div>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {personal.hobbies.map((hobby) => (
                      <span
                        key={hobby}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#0B0F17] text-[#E2E8F0] border border-[#1E293B]"
                      >
                        {hobby}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
