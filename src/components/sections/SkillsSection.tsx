import React from 'react';
import { Server, Layout, Database, Wrench, Layers } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const categoryIcons = {
  backend: Server,
  frontend: Layout,
  database: Database,
  tools: Wrench,
};

export const SkillsSection: React.FC = () => {
  // Only display categories that actually contain items
  const activeSkillCategories = portfolioData.skills.filter(
    (cat) => cat.items && cat.items.length > 0
  );

  return (
    <section id="skills" className="py-16 md:py-24 border-t border-[#1E293B]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
            <Layers size={14} />
            <span>Năng lực kỹ thuật</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Kỹ năng chuyên môn
          </h2>
          <p className="text-[#94A3B8] max-w-2xl text-base">
            Các công nghệ và công cụ đã được áp dụng trực tiếp qua các dự án mã nguồn thực tế (Chirp &amp; GuitarX). Không tự đánh giá theo thanh phần trăm.
          </p>
        </div>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeSkillCategories.map((category) => {
            const Icon = categoryIcons[category.categoryKey] || Layers;

            return (
              <div
                key={category.categoryKey}
                className="rounded-2xl bg-[#131B2A] border border-[#1E293B] p-6 hover:border-[#38BDF8]/40 transition-all duration-200 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0B0F17] border border-[#1E293B] flex items-center justify-center text-[#38BDF8] group-hover:scale-105 group-hover:border-[#38BDF8]/50 transition-all">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#94A3B8] mt-0.5">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  {/* SkillsSection Badges */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[#0B0F17] text-[#E2E8F0] border border-[#1E293B] hover:border-[#38BDF8]/60 hover:text-white transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1E293B]/60 text-[11px] font-mono text-[#64748B] flex items-center justify-between">
                  <span>Xác thực từ mã nguồn</span>
                  <span className="text-[#38BDF8]">{category.items.length} công nghệ</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
