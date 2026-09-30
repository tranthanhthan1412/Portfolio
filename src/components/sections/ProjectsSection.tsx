import React, { useState } from 'react';
import {
  ExternalLink,
  Info,
  CheckCircle2,
  FolderGit2,
  Image as ImageIcon,
  MessageSquare,
  Music,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import type { Project } from '../../types/portfolio';
import { ProjectDetailsModal } from '../modals/ProjectDetailsModal';
import { GithubIcon } from '../SocialIcons';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-16 md:py-24 border-t border-[#1E293B]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
            <FolderGit2 size={14} />
            <span>Sản phẩm thực tế</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Dự án tiêu biểu
          </h2>
          <p className="text-[#94A3B8] max-w-2xl text-base">
            Hai dự án mã nguồn thực tế đã được rà soát cấu trúc, dependency và tính năng triển khai thực tế.
          </p>
        </div>

        {/* Project Cards (Two Prominent Cards) */}
        <div className="space-y-12">
          {projects.map((project, index) => {
            const isChirp = project.id === 'chirp';
            const IconComponent = isChirp ? MessageSquare : Music;

            return (
              <article
                key={project.id}
                className="rounded-2xl bg-[#131B2A] border border-[#1E293B] hover:border-[#38BDF8]/40 transition-all duration-300 overflow-hidden shadow-xl shadow-black/30 group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  {/* Left Column: Visual Placeholder Box */}
                  <div className="lg:col-span-5 bg-[#0B0F17] p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#1E293B] relative overflow-hidden">
                    {/* Background subtle motif */}
                    <div className="absolute top-0 right-0 w-48 h-48 bg-[#38BDF8]/5 blur-3xl pointer-events-none rounded-full" />

                    {/* Badge / Tag top */}
                    <div className="flex items-center justify-between text-xs font-mono text-[#64748B]">
                      <span className="flex items-center gap-1.5 text-[#38BDF8]">
                        <IconComponent size={14} />
                        Dự án 0{index + 1}
                      </span>
                      <span>Mã nguồn GitHub</span>
                    </div>

                    {/* Placeholder Frame */}
                    <div className="my-8 py-10 px-4 rounded-xl border border-dashed border-[#1E293B] bg-[#131B2A]/50 flex flex-col items-center justify-center text-center">
                      <div className="w-14 h-14 rounded-2xl bg-[#0B0F17] border border-[#1E293B] text-[#38BDF8] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        <ImageIcon size={24} />
                      </div>
                      <div className="text-sm font-semibold text-white">
                        {project.title.split('—')[0].trim()}
                      </div>
                      <p className="text-xs text-[#94A3B8] mt-1 italic">
                        Ảnh dự án sẽ được cập nhật
                      </p>
                    </div>

                    {/* Quick tech pills */}
                    <div>
                      <div className="text-[11px] font-mono text-[#64748B] mb-2 uppercase tracking-wider">
                        Công nghệ cốt lõi
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.backend.slice(0, 3).map((item) => (
                          <span
                            key={item}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#131B2A] text-[#38BDF8] border border-[#1E293B]"
                          >
                            {item}
                          </span>
                        ))}
                        {project.techStack.frontend.slice(0, 2).map((item) => (
                          <span
                            key={item}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#131B2A] text-[#E2E8F0] border border-[#1E293B]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Project Details & Features */}
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                    <div>
                      {/* Title & Tagline */}
                      <div className="space-y-1.5">
                        <h3 className="text-2xl font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-[#38BDF8]">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Role if specified by user */}
                      {project.role ? (
                        <div className="mt-3 inline-block px-2.5 py-1 rounded-md text-xs font-mono bg-[#0B0F17] text-emerald-400 border border-emerald-500/30">
                          Vai trò: {project.role}
                        </div>
                      ) : null}

                      {/* Description */}
                      <p className="mt-4 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                        {project.description}
                      </p>

                      {/* Key Features (Verified 3-5 items) */}
                      <div className="mt-6 space-y-2.5">
                        <div className="text-xs font-mono uppercase text-[#64748B] tracking-wider">
                          Tính năng chính đã triển khai:
                        </div>
                        <ul className="space-y-2">
                          {project.keyFeatures.map((feature, fIndex) => (
                            <li key={fIndex} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#CBD5E1]">
                              <CheckCircle2 size={16} className="text-[#38BDF8] shrink-0 mt-0.5" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Bottom Action Buttons */}
                    <div className="pt-6 border-t border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        {/* GitHub Button */}
                        <a
                          href={project.repositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B0F17] hover:bg-[#1E293B] text-white text-xs sm:text-sm font-semibold border border-[#1E293B] hover:border-[#38BDF8] transition-all focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                        >
                          <GithubIcon size={16} />
                          <span>Mã nguồn GitHub</span>
                        </a>

                        {/* Live Demo button: Only show if valid URL */}
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#38BDF8] text-[#0B0F17] text-xs sm:text-sm font-semibold hover:bg-[#38BDF8]/90 transition-all focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                          >
                            <ExternalLink size={16} />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>

                      {/* Detail Modal Trigger */}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#1E293B]/70 hover:bg-[#1E293B] text-[#38BDF8] hover:text-white text-xs sm:text-sm font-medium border border-[#38BDF8]/30 hover:border-[#38BDF8] transition-all focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                      >
                        <Info size={16} />
                        <span>Chi tiết dự án</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Modal Dialog for In-Depth Technical Details */}
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
