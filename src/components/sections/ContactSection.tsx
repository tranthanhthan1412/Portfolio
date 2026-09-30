import React from 'react';
import { Mail, Phone, Send, ArrowUpRight, FileText } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { GithubIcon, LinkedinIcon } from '../SocialIcons';

interface ContactSectionProps {
  onOpenCv?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenCv }) => {
  const { personal, social } = portfolioData;

  // Filter out any contact links that are empty
  const contactItems = [
    {
      label: 'Email trực tiếp',
      value: social.email,
      href: `mailto:${social.email}`,
      icon: Mail,
      enabled: Boolean(social.email && social.email.trim() !== ''),
      isCv: false,
    },
    {
      label: 'GitHub cá nhân',
      value: social.github.replace('https://', ''),
      href: social.github,
      icon: GithubIcon,
      enabled: Boolean(social.github),
      isCv: false,
    },
    {
      label: 'Hồ sơ CV (PDF)',
      value: 'CV ứng tuyển (Xem & Tải)',
      href: personal.cvUrl,
      icon: FileText,
      enabled: Boolean(personal.cvUrl && personal.cvUrl.trim() !== ''),
      isCv: true,
    },
    {
      label: 'LinkedIn',
      value: social.linkedin.replace('https://', ''),
      href: social.linkedin,
      icon: LinkedinIcon,
      enabled: Boolean(social.linkedin && social.linkedin.trim() !== ''),
      isCv: false,
    },
    {
      label: 'Số điện thoại',
      value: social.phone,
      href: `tel:${social.phone}`,
      icon: Phone,
      enabled: Boolean(social.phone && social.phone.trim() !== ''),
      isCv: false,
    },
  ].filter((item) => item.enabled);

  return (
    <section id="contact" className="py-16 md:py-24 border-t border-[#1E293B]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#131B2A] to-[#0B0F17] border border-[#1E293B] p-8 sm:p-12 relative overflow-hidden">
          {/* Subtle glow effect */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#38BDF8]/5 blur-3xl pointer-events-none rounded-full" />

          <div className="max-w-3xl space-y-6 relative">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
              <Send size={14} />
              <span>Kết nối &amp; Hợp tác</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Liên hệ ứng tuyển
            </h2>

            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              Mình đang tích cực tìm kiếm cơ hội thực tập vị trí{' '}
              <strong className="text-white font-semibold">{personal.role}</strong>. Nếu quý anh/chị nhà tuyển dụng hoặc doanh nghiệp cảm thấy năng lực và tinh thần học hỏi của mình phù hợp với dự án, rất mong nhận được cơ hội trao đổi!
            </p>

            {/* Verified ContactSection Methods */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      if (item.isCv && onOpenCv) {
                        e.preventDefault();
                        onOpenCv();
                      }
                    }}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-[#0B0F17] border border-[#1E293B] hover:border-[#38BDF8]/60 group flex items-center justify-between transition-all focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#131B2A] border border-[#1E293B] flex items-center justify-center text-[#38BDF8] group-hover:scale-105 transition-transform">
                        <Icon size={18} />
                      </div>
                      <div>
                        <div className="text-xs font-mono text-[#64748B]">{item.label}</div>
                        <div className="text-sm font-semibold text-white group-hover:text-[#38BDF8] transition-colors truncate max-w-[200px]">
                          {item.value}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight size={16} className="text-[#64748B] group-hover:text-[#38BDF8] transition-colors" />
                  </a>
                );
              })}
            </div>

            {/* Note on editable channels */}
            <div className="pt-4 text-xs font-mono text-[#64748B]">
              * Các kênh liên hệ có thể cập nhật trong file{' '}
              <code className="text-[#38BDF8] bg-[#0B0F17] px-1.5 py-0.5 rounded border border-[#1E293B]">
                src/data/portfolio.ts
              </code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
