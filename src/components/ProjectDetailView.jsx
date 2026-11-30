import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  X,
  CheckCircle2,
  Sun,
  Moon,
  Quote,
} from 'lucide-react';

export default function ProjectDetailView({
  project,
  allProjects,
  onBack,
  onSelectProject,
  theme = 'dark',
  onToggleTheme,
  testimonials = [],
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.id]);

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];
  const matchedTestimonial = testimonials.find((t) => t.projectId === project.id);
  const isLight = theme === 'light';

  return (
    <div className="min-h-screen text-[var(--text-primary)] pb-20">
      {/* Sticky Minimalist Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg-header)] backdrop-blur-md border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[12.5px] font-semibold tracking-wider uppercase text-[var(--text-primary)] hover:opacity-70 transition-opacity cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            返回作品集
          </button>

          <div className="hidden sm:flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] uppercase text-[var(--text-muted)]">
            <span>{project.num}</span>
            <span>·</span>
            <span>{project.categoryLabel}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <div className="flex items-center gap-2">
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isLight ? '切换至暗色模式' : '切换至亮色模式'}
                title={isLight ? '切换至暗色模式' : '切换至亮色模式'}
                className="w-8 h-8 rounded-full border border-[var(--border-strong)] hover:border-[var(--border-hover)] bg-[var(--bg-chip)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                {isLight ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="rounded-full border border-[var(--border-strong)] hover:border-[var(--border-hover)] px-3 py-1.5 text-[11.5px] font-medium text-[var(--text-secondary)] transition-colors cursor-pointer"
            >
              上一个
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="rounded-full bg-[var(--accent-bg)] hover:bg-[var(--accent-bg-hover)] text-[var(--accent-text)] px-4 py-1.5 text-[11.5px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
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
              <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[var(--text-muted)]">
                <span>CASE STUDY {project.num}</span>
                <span className="w-8 h-[1px] bg-[var(--hairline)]" />
                <span>{project.categoryLabel}</span>
              </div>

              <div className="font-condensed text-[44px] sm:text-[62px] leading-[0.92] uppercase text-[var(--text-primary)] tracking-wide">
                {project.titleEn}
              </div>

              <h1 className="text-[22px] sm:text-[28px] font-bold text-[var(--text-primary)]">
                {project.titleCn}
              </h1>

              <p className="text-[15px] leading-[1.78] text-[var(--text-body)] max-w-[680px]">
                {project.subtitle}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
              {project.deliverables.map((d) => (
                <span
                  key={d}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-1 text-[11.5px] font-medium text-[var(--text-secondary)]"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>

          {/* Clickable Hero Visual Frame */}
          <div
            onClick={() => setLightboxOpen(true)}
            className={`relative rounded-[22px] overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-input)] cursor-zoom-in group ${
              isLight
                ? 'shadow-[0_24px_60px_rgba(24,24,20,0.16)]'
                : 'shadow-[0_28px_70px_rgba(0,0,0,0.55)]'
            }`}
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
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-[var(--border-subtle)] py-5 text-[12.5px]">
            <div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-[var(--text-muted)]">
                担任角色
              </div>
              <div className="font-semibold text-[var(--text-primary)] mt-1">{project.role}</div>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-[var(--text-muted)]">
                项目年份
              </div>
              <div className="font-semibold text-[var(--text-primary)] mt-1">{project.year}</div>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-[var(--text-muted)]">
                覆盖平台
              </div>
              <div className="font-semibold text-[var(--text-primary)] mt-1">
                {project.platform}
              </div>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-[var(--text-muted)]">
                所属分类
              </div>
              <div className="font-semibold text-[var(--text-primary)] mt-1">
                {project.categoryLabel}
              </div>
            </div>
          </div>

          {/* 3 Impact Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-1.5"
              >
                <div className="font-condensed text-[42px] leading-none text-[var(--text-primary)]">
                  {m.value}
                </div>
                <div className="text-[12.5px] text-[var(--text-muted)]">{m.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Challenge vs Solution Split */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] p-6 sm:p-7 space-y-3">
            <div className="text-[10.5px] font-bold tracking-[0.22em] uppercase text-[var(--text-muted)]">
              01 · CHALLENGE / 核心痛点
            </div>
            <p className="text-[14.5px] leading-[1.82] text-[var(--text-secondary)]">
              {project.challenge}
            </p>
          </div>

          <div className="rounded-2xl bg-[var(--bg-surface-elevated)] border border-[var(--border-strong)] p-6 sm:p-7 space-y-3">
            <div className="text-[10.5px] font-bold tracking-[0.22em] uppercase text-[var(--text-primary)]">
              02 · SOLUTION / 破局方案
            </div>
            <p className="text-[14.5px] leading-[1.82] text-[var(--text-primary)]">
              {project.solution}
            </p>
          </div>
        </section>

        {/* 3 Highlights Breakdown */}
        <section className="space-y-5">
          <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--text-muted)]">
            03 · DESIGN BREAKDOWN / 核心交互与界面亮点
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {project.highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-2.5 hover:border-[var(--border-hover)] transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--text-secondary)]" />
                <h3 className="text-[15px] font-bold text-[var(--text-primary)] pt-1">{h.title}</h3>
                <p className="text-[13px] leading-[1.72] text-[var(--text-body)]">{h.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stakeholder Endorsement (if matched) */}
        {matchedTestimonial && (
          <section className="space-y-4">
            <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--text-muted)]">
              04 · STAKEHOLDER ENDORSEMENT / 合作方评价
            </div>
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <Quote className="w-5 h-5 text-[var(--text-muted)]" />
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)]">
                  {matchedTestimonial.badge}
                </span>
              </div>
              <p className="text-[15px] sm:text-[16px] leading-[1.85] text-[var(--text-primary)]">
                {matchedTestimonial.quote}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)] text-[12.5px]">
                <div>
                  <span className="font-bold text-[var(--text-primary)]">
                    {matchedTestimonial.author}
                  </span>
                  <span className="text-[var(--text-muted)]">
                    {' '}
                    · {matchedTestimonial.role} @ {matchedTestimonial.company}
                  </span>
                </div>
                <span className="text-[11px] text-[var(--text-faint)]">
                  {matchedTestimonial.relation}
                </span>
              </div>
            </div>
          </section>
        )}

        {/* Bottom Next Project Card */}
        <section
          onClick={() => onSelectProject(nextProject)}
          className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-hover)] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer group transition-all"
        >
          <div>
            <div className="text-[10.5px] tracking-[0.22em] uppercase text-[var(--text-muted)]">
              NEXT PROJECT · 下一个项目 ({nextProject.num})
            </div>
            <div className="text-[20px] sm:text-[24px] font-bold text-[var(--text-primary)] mt-1 group-hover:translate-x-1 transition-transform">
              {nextProject.titleCn}
            </div>
          </div>

          <span className="rounded-full bg-[var(--accent-bg)] group-hover:bg-[var(--accent-bg-hover)] text-[var(--accent-text)] px-5 py-2.5 text-[12.5px] font-bold inline-flex items-center gap-1.5 shrink-0 transition-colors">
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
