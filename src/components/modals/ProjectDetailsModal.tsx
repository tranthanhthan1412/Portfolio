import React, { useEffect } from 'react';
import { X, ExternalLink, Cpu, CheckCircle2, Database, Layout, Server, Sparkles } from 'lucide-react';
import type { Project } from '../../types/portfolio';
import { GithubIcon } from '../SocialIcons';

interface ProjectDetailsModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { technicalDetails } = project;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0B0F17]/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Window */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#131B2A] border border-[#1E293B] rounded-2xl shadow-2xl shadow-black/80 flex flex-col overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-6 border-b border-[#1E293B] flex items-start justify-between gap-4 bg-[#0B0F17]/50">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#38BDF8] mb-1">
              <Cpu size={14} />
              <span>Chi tiết kỹ thuật dự án</span>
            </div>
            <h3 id="modal-title" className="text-xl sm:text-2xl font-bold text-white">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#1E293B] border border-transparent hover:border-[#38BDF8]/40 transition-colors focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            aria-label="Đóng chi tiết dự án"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-[#94A3B8] text-sm leading-relaxed divide-y divide-[#1E293B]/60">
          {/* Architecture Section */}
          <div className="space-y-3">
            <h4 className="text-base font-semibold text-white flex items-center gap-2">
              <Server size={16} className="text-[#38BDF8]" />
              <span>Kiến trúc hệ thống</span>
            </h4>
            <div className="p-4 rounded-xl bg-[#0B0F17] border border-[#1E293B] text-slate-300">
              <p>{technicalDetails.architecture}</p>
            </div>
          </div>

          {/* Key Highlights Section */}
          {technicalDetails.highlights && technicalDetails.highlights.length > 0 && (
            <div className="pt-6 space-y-3">
              <h4 className="text-base font-semibold text-white flex items-center gap-2">
                <Sparkles size={16} className="text-[#38BDF8]" />
                <span>Điểm kỹ thuật đáng chú ý đã kiểm chứng</span>
              </h4>
              <ul className="space-y-2.5">
                {technicalDetails.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-[#38BDF8] shrink-0 mt-0.5" />
                    <span className="text-[#E2E8F0]">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Backend & Frontend Technical Details Grid */}
          <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {technicalDetails.backendImplementation && (
              <div className="p-4 rounded-xl bg-[#0B0F17] border border-[#1E293B] space-y-2">
                <div className="text-xs font-mono font-semibold text-[#38BDF8] uppercase tracking-wider flex items-center gap-1.5">
                  <Server size={14} />
                  <span>Xử lý Backend &amp; Logic</span>
                </div>
                <ul className="space-y-2 text-xs text-[#CBD5E1]">
                  {technicalDetails.backendImplementation.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#38BDF8]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {technicalDetails.databaseDesign && (
              <div className="p-4 rounded-xl bg-[#0B0F17] border border-[#1E293B] space-y-2">
                <div className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Database size={14} />
                  <span>Mô hình Cơ sở dữ liệu</span>
                </div>
                <ul className="space-y-2 text-xs text-[#CBD5E1]">
                  {technicalDetails.databaseDesign.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Complete Tech Stack Categories */}
          <div className="pt-6 space-y-3">
            <h4 className="text-base font-semibold text-white flex items-center gap-2">
              <Layout size={16} className="text-[#38BDF8]" />
              <span>Toàn bộ ngăn xếp công nghệ (Tech Stack)</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 rounded-lg bg-[#0B0F17] border border-[#1E293B]">
                <div className="text-[11px] font-mono text-[#38BDF8] mb-1.5">Backend</div>
                <div className="flex flex-wrap gap-1">
                  {project.techStack.backend.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded text-[11px] bg-[#131B2A] text-slate-300 border border-[#1E293B]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#0B0F17] border border-[#1E293B]">
                <div className="text-[11px] font-mono text-[#38BDF8] mb-1.5">Frontend</div>
                <div className="flex flex-wrap gap-1">
                  {project.techStack.frontend.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded text-[11px] bg-[#131B2A] text-slate-300 border border-[#1E293B]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#0B0F17] border border-[#1E293B]">
                <div className="text-[11px] font-mono text-[#38BDF8] mb-1.5">Database</div>
                <div className="flex flex-wrap gap-1">
                  {project.techStack.database.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded text-[11px] bg-[#131B2A] text-slate-300 border border-[#1E293B]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#0B0F17] border border-[#1E293B]">
                <div className="text-[11px] font-mono text-[#38BDF8] mb-1.5">Công cụ</div>
                <div className="flex flex-wrap gap-1">
                  {project.techStack.tools.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded text-[11px] bg-[#131B2A] text-slate-300 border border-[#1E293B]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SiteFooter Actions */}
        <div className="p-4 sm:p-6 border-t border-[#1E293B] bg-[#0B0F17]/70 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#64748B] font-mono">
            Mã nguồn đã được rà soát trực tiếp từ GitHub
          </div>

          <div className="flex items-center gap-3">
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B0F17] hover:bg-[#1E293B] text-white text-xs font-semibold border border-[#1E293B] hover:border-[#38BDF8] transition-colors"
            >
              <GithubIcon size={15} />
              <span>Xem Repository</span>
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#38BDF8] text-[#0B0F17] text-xs font-semibold hover:bg-[#38BDF8]/90 transition-colors"
              >
                <ExternalLink size={14} />
                <span>Live Demo</span>
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#1E293B] hover:bg-[#334155] text-white text-xs font-medium transition-colors"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
