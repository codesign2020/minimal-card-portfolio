import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X, CheckCircle2 } from 'lucide-react';

export default function ProjectDetailView({
  project,
  allProjects,
  onBack,
  onSelectProject,
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.id]);

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <div className="min-h-screen text-[#F2F2F0] pb-20">
      {/* Sticky Minimalist Header */}
      <header className="sticky top-0 z-40 bg-[#1F1F1F]/90 backdrop-blur-md border-b border-white/10">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[12.5px] font-semibold tracking-wider uppercase text-[#F5F5F3] hover:text-white/70 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            返回作品集
          </button>

          <div className="hidden sm:flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8E8E8A]">
            <span>{project.num}</span>
            <span>·</span>
            <span>{project.categoryLabel}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="rounded-full border border-white/15 hover:border-white/45 px-3 py-1.5 text-[11.5px] font-medium text-[#D4D4D0] transition-colors cursor-pointer"
            >
              上一个
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="rounded-full bg-[#F2F2F0] hover:bg-white text-[#1B1B1B] px-4 py-1.5 text-[11.5px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              下一个
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1040px] px-5 sm:px-8 pt-10 sm:pt-14 space-y-12">
        {/* Title & Hero Visual Banner */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#9A9A95]">
                <span>CASE STUDY {project.num}</span>
                <span className="w-8 h-[1px] bg-white/30" />
                <span>{project.categoryLabel}</span>
              </div>

              <div className="font-condensed text-[44px] sm:text-[62px] leading-[0.92] uppercase text-[#F5F5F3] tracking-wide">
                {project.titleEn}
              </div>

              <h1 className="text-[22px] sm:text-[28px] font-bold text-white/95">
                {project.titleCn}
              </h1>

              <p className="text-[15px] leading-[1.78] text-[#A8A8A3] max-w-[680px]">
                {project.subtitle}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
              {project.deliverables.map((d) => (
                <span
                  key={d}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11.5px] font-medium text-[#D4D4D0]"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>

          {/* Clickable Hero Visual Frame */}
          <div
            onClick={() => setLightboxOpen(true)}
            className="relative rounded-[22px] overflow-hidden border border-white/12 bg-[#1A1A1A] shadow-[0_28px_70px_rgba(0,0,0,0.55)] cursor-zoom-in group"
          >
            <img
              src={project.coverImg}
              alt={project.titleCn}
              className="w-full max-h-[480px] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-[11.5px] font-medium text-white/90 opacity-85 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
              点击放大预览设计稿
            </span>
          </div>

          {/* 4-Column Metadata Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-white/12 py-5 text-[12.5px]">
            <div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-[#8A8A85]">担任角色</div>
              <div className="font-semibold text-[#F2F2F0] mt-1">{project.role}</div>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-[#8A8A85]">项目年份</div>
              <div className="font-semibold text-[#F2F2F0] mt-1">{project.year}</div>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-[#8A8A85]">覆盖平台</div>
              <div className="font-semibold text-[#F2F2F0] mt-1">{project.platform}</div>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-[#8A8A85]">所属分类</div>
              <div className="font-semibold text-[#F2F2F0] mt-1">{project.categoryLabel}</div>
            </div>
          </div>

          {/* 3 Impact Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-[#2A2A2A]/90 border border-white/10 p-6 space-y-1.5"
              >
                <div className="font-condensed text-[42px] leading-none text-[#F5F5F3]">
                  {m.value}
                </div>
                <div className="text-[12.5px] text-[#9E9E99]">{m.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Challenge vs Solution Split */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-[#262626] border border-white/10 p-6 sm:p-7 space-y-3">
            <div className="text-[10.5px] font-bold tracking-[0.22em] uppercase text-[#8E8E8A]">
              01 · CHALLENGE / 核心痛点
            </div>
            <p className="text-[14.5px] leading-[1.82] text-[#D6D6D2]">{project.challenge}</p>
          </div>

          <div className="rounded-2xl bg-[#2E2E2E] border border-white/15 p-6 sm:p-7 space-y-3">
            <div className="text-[10.5px] font-bold tracking-[0.22em] uppercase text-[#F5F5F3]">
              02 · SOLUTION / 破局方案
            </div>
            <p className="text-[14.5px] leading-[1.82] text-[#F2F2F0]">{project.solution}</p>
          </div>
        </section>

        {/* 3 Highlights Breakdown */}
        <section className="space-y-5">
          <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#8E8E8A]">
            03 · DESIGN BREAKDOWN / 核心交互与界面亮点
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {project.highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-2xl bg-[#272727] border border-white/10 p-6 space-y-2.5 hover:border-white/25 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4D4D0]" />
                <h3 className="text-[15px] font-bold text-[#F5F5F3] pt-1">{h.title}</h3>
                <p className="text-[13px] leading-[1.72] text-[#9E9E99]">{h.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Next Project Card */}
        <section
          onClick={() => onSelectProject(nextProject)}
          className="rounded-2xl bg-[#2A2A2A] border border-white/12 hover:border-white/35 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer group transition-all"
        >
          <div>
            <div className="text-[10.5px] tracking-[0.22em] uppercase text-[#8E8E8A]">
              NEXT PROJECT · 下一个项目 ({nextProject.num})
            </div>
            <div className="text-[20px] sm:text-[24px] font-bold text-[#F5F5F3] mt-1 group-hover:translate-x-1 transition-transform">
              {nextProject.titleCn}
            </div>
          </div>

          <span className="rounded-full bg-[#F2F2F0] text-[#1B1B1B] px-5 py-2.5 text-[12.5px] font-bold inline-flex items-center gap-1.5 shrink-0">
            进入项目详情
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </section>
      </main>

      {/* Lightbox Zoom Modal */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={project.coverImg}
            alt={project.titleCn}
            className="max-w-full max-h-[88vh] rounded-2xl border border-white/15 shadow-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
