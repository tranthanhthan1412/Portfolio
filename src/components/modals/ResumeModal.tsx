import React, { useEffect } from 'react';
import { X, ExternalLink, Download, FileText, CheckCircle2 } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  cvUrl: string;
  candidateName?: string;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  cvUrl,
  candidateName = 'Trần Thanh Thắng',
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0B0F17]/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Window */}
      <div className="relative w-full max-w-5xl h-[92vh] bg-[#131B2A] border border-[#1E293B] rounded-2xl shadow-2xl shadow-black/80 flex flex-col overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-[#1E293B] flex items-center justify-between gap-4 bg-[#0B0F17]/90 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#38BDF8]/10 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
              <FileText size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 id="cv-modal-title" className="text-base sm:text-lg font-bold text-white tracking-tight">
                  CV Ứng tuyển — {candidateName}
                </h3>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CheckCircle2 size={11} /> File PDF
                </span>
              </div>
              <p className="text-xs font-mono text-[#94A3B8]">
                Hồ sơ ứng tuyển (PDF)
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 ml-auto">
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E293B] hover:bg-[#38BDF8]/20 text-[#CBD5E1] hover:text-[#38BDF8] border border-[#334155] text-xs font-medium transition-all"
              title="Mở PDF trong tab mới"
            >
              <ExternalLink size={13} />
              <span className="hidden sm:inline">Mở tab mới</span>
            </a>

            <a
              href={cvUrl}
              download="tran-thanh-thang-resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#38BDF8] hover:bg-[#38BDF8]/90 text-[#0B0F17] font-semibold text-xs transition-all shadow-md shadow-[#38BDF8]/20"
              title="Tải file PDF về máy"
            >
              <Download size={13} />
              <span>Tải CV</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#1E293B] transition-colors focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
              aria-label="Đóng cửa sổ CV"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Body / PDF Viewer Frame */}
        <div className="relative flex-1 bg-[#080C13] overflow-hidden flex flex-col">
          <iframe
            src={`${cvUrl}#toolbar=1&navpanes=0`}
            title={`CV của ${candidateName}`}
            className="w-full h-full border-none flex-1"
          />

          {/* Fallback bar at bottom */}
          <div className="py-2 px-4 bg-[#0B0F17] border-t border-[#1E293B] flex items-center justify-between text-xs text-[#94A3B8]">
            <span>Nếu trình duyệt không tải trực tiếp được nội dung PDF phía trên:</span>
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38BDF8] hover:underline font-medium inline-flex items-center gap-1"
            >
              Bấm vào đây để mở trực tiếp <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
