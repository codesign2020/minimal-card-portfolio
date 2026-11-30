import React from 'react';
import { Award, GraduationCap, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { PlatformIcon } from './SocialIcons';

export default function AboutCareerView({ designerBio, onChangeView }) {
  return (
    <main className="flex-1 lg:h-full lg:overflow-y-auto py-4 lg:py-6 pr-1 sm:pr-3">
      <div className="max-w-[840px] space-y-10 pb-12">
        {/* Bio Header */}
        <section className="space-y-4">
          <div className="text-[10.5px] font-semibold tracking-[0.26em] uppercase text-[var(--text-muted)]">
            ABOUT &amp; CHRONOLOGY · 关于与职业履历
          </div>

          <div className="space-y-2">
            <h1 className="font-condensed text-[48px] sm:text-[62px] leading-[0.95] text-[var(--text-primary)]">
              {designerBio.nameEn} · {designerBio.nameCn}
            </h1>
            <div className="text-[14.5px] font-semibold text-[var(--text-secondary)]">
              {designerBio.title}
            </div>
          </div>

          <p className="text-[15px] leading-[1.82] text-[var(--text-body)]">
            {designerBio.intro}
          </p>

          {/* Quick External Profile Pills */}
          <div className="flex flex-wrap gap-2 pt-1">
            {designerBio.socialLinks
              .filter((l) => ['dribbble', 'pinterest', 'behance', 'figma'].includes(l.id))
              .map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)] px-3.5 py-1.5 text-[11.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
                >
                  <PlatformIcon id={link.id} className="w-3.5 h-3.5" />
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-65" />
                </a>
              ))}
          </div>
        </section>

        {/* 4-Column Career Metrics Strip */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {designerBio.careerMetrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 sm:p-5 space-y-1.5"
            >
              <div className="font-condensed text-[36px] sm:text-[40px] leading-none text-[var(--text-primary)]">
                {m.value}
              </div>
              <div className="text-[12px] font-semibold text-[var(--text-secondary)] leading-snug">
                {m.label}
              </div>
              <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">{m.detail}</p>
            </div>
          ))}
        </section>

        {/* 3-Column Core Capabilities Matrix + Skills Chips */}
        <section className="space-y-4">
          <div className="text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[var(--text-muted)]">
            CORE CAPABILITIES · 核心能力矩阵
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {designerBio.capabilities.map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-3"
              >
                <div className="flex items-center gap-2 text-[13.5px] font-bold text-[var(--text-primary)]">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                  <span>{cap.title}</span>
                </div>
                <ul className="space-y-1.5">
                  {cap.items.map((item) => (
                    <li
                      key={item}
                      className="text-[12.5px] text-[var(--text-body)] flex items-start gap-2"
                    >
                      <span className="mt-2 w-1 h-1 rounded-full bg-[var(--text-muted)] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {designerBio.skills.map((s) => (
              <span
                key={s}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3.5 py-1 text-[12px] text-[var(--text-secondary)]"
              >
                {s}
              </span>
            ))}
          </div>
        </section>

        {/* Rich Vertical Career Chronology */}
        <section className="space-y-5 border-t border-[var(--border-subtle)] pt-8">
          <div className="text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[var(--text-muted)]">
            CAREER CHRONOLOGY · 职业生涯深度履历
          </div>

          <div className="relative pl-5 sm:pl-6 border-l border-[var(--border-strong)] space-y-5">
            {designerBio.timeline.map((t, index) => (
              <article
                key={t.period}
                className="relative rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-5 sm:p-6 space-y-3.5 transition-colors"
              >
                {/* Timeline Dot */}
                <span
                  className={`absolute -left-[25px] sm:-left-[29px] top-6 w-2.5 h-2.5 rounded-full border-2 border-[var(--bg-solid)] ${
                    index === 0 ? 'bg-[var(--text-primary)]' : 'bg-[var(--text-muted)]'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-1">
                    <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
                      {t.role}
                    </h2>
                    <div className="text-[13px] font-medium text-[var(--text-secondary)]">
                      {t.company}{' '}
                      <span className="text-[var(--text-muted)] font-normal">· {t.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-0.5 text-[11px] font-mono text-[var(--text-secondary)]">
                      {t.period}
                    </span>
                    <span className="text-[11px] text-[var(--text-faint)]">{t.duration}</span>
                  </div>
                </div>

                <p className="text-[13.5px] leading-[1.75] text-[var(--text-body)]">{t.summary}</p>

                <ul className="space-y-2 pt-1">
                  {t.achievements.map((ach) => (
                    <li
                      key={ach}
                      className="text-[13px] leading-[1.7] text-[var(--text-secondary)] flex items-start gap-2.5"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--text-primary)]/70 shrink-0" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[var(--bg-chip)] border border-[var(--border-subtle)] px-2.5 py-0.5 text-[11px] text-[var(--text-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Honors, Patents & Education */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-4 border-t border-[var(--border-subtle)] pt-8">
          <div className="md:col-span-7 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[var(--text-muted)]">
              <Award className="w-3.5 h-3.5" />
              <span>HONORS &amp; PATENTS · 奖项与专利</span>
            </div>
            <ul className="space-y-3">
              {designerBio.recognition.awards.map((aw) => (
                <li
                  key={aw.title}
                  className="flex items-start justify-between gap-3 text-[13px] pb-2.5 border-b border-[var(--border-subtle)] last:border-b-0 last:pb-0"
                >
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">{aw.title}</div>
                    <div className="text-[12px] text-[var(--text-muted)] mt-0.5">{aw.work}</div>
                  </div>
                  <span className="font-mono text-[11.5px] text-[var(--text-faint)] shrink-0">
                    {aw.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[var(--text-muted)]">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>EDUCATION · 教育背景</span>
              </div>
              <div className="space-y-1.5">
                <div className="text-[15px] font-bold text-[var(--text-primary)]">
                  {designerBio.recognition.education.school}
                </div>
                <div className="text-[13px] leading-relaxed text-[var(--text-body)]">
                  {designerBio.recognition.education.degree}
                </div>
              </div>
            </div>
            <div className="text-[11.5px] font-mono text-[var(--text-faint)] pt-3 border-t border-[var(--border-subtle)]">
              {designerBio.recognition.education.period}
            </div>
          </div>
        </section>

        {/* Bottom Bridge CTA */}
        <section className="pt-2">
          <button
            type="button"
            onClick={() => onChangeView('impact')}
            className="w-full rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] hover:border-[var(--border-hover)] p-5 sm:p-6 flex items-center justify-between gap-4 text-left group transition-all cursor-pointer"
          >
            <div>
              <div className="text-[10.5px] tracking-[0.22em] uppercase text-[var(--text-muted)]">
                NEXT · 商业交付验证
              </div>
              <div className="text-[16px] sm:text-[18px] font-bold text-[var(--text-primary)] mt-1">
                查看商业成果展示与客户评价
              </div>
            </div>
            <span className="rounded-full bg-[var(--accent-bg)] group-hover:bg-[var(--accent-bg-hover)] text-[var(--accent-text)] px-4 py-2 text-[12px] font-bold inline-flex items-center gap-1.5 shrink-0 transition-colors">
              <span>前往查看</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </button>
        </section>
      </div>
    </main>
  );
}
