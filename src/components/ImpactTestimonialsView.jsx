import React from 'react';
import { ArrowUpRight, ArrowRight, Quote, TrendingUp } from 'lucide-react';

export default function ImpactTestimonialsView({
  designerBio,
  projects,
  onOpenDetail,
  onChangeView,
}) {
  const findProject = (projectId) => projects.find((p) => p.id === projectId);

  return (
    <main className="flex-1 lg:h-full lg:overflow-y-auto py-4 lg:py-6 pr-1 sm:pr-3">
      <div className="max-w-[840px] space-y-10 pb-12">
        {/* Section Header */}
        <section className="space-y-3">
          <div className="text-[10.5px] font-semibold tracking-[0.26em] uppercase text-[var(--text-muted)]">
            IMPACT &amp; ENDORSEMENTS · 成果展示与客户口碑
          </div>
          <h1 className="font-condensed text-[46px] sm:text-[60px] leading-[0.95] text-[var(--text-primary)]">
            PROVEN IMPACT &amp; CLIENT PRAISE
          </h1>
          <p className="text-[15px] leading-[1.8] text-[var(--text-body)] max-w-[660px]">
            好设计不止于视觉克制，更体现在可量化的业务增长、工程研发提效与合作方的长期信任。以下是部分已上线项目的核心商业结果与合作伙伴真实反馈。
          </p>
        </section>

        {/* 01. Quantified Shipped Outcomes */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[var(--text-muted)]">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>01 · SHIPPED OUTCOMES / 代表项目商业成果</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {designerBio.outcomeShowcase.map((item) => {
              const matchedProject = findProject(item.projectId);
              return (
                <article
                  key={item.projectId}
                  onClick={() => matchedProject && onOpenDetail(matchedProject)}
                  className="group rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-hover)] p-5 sm:p-6 flex flex-col justify-between gap-4 cursor-pointer transition-all hover:-translate-y-0.5"
                >
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="font-condensed text-[46px] leading-none text-[var(--text-primary)]">
                        {item.metric}
                      </div>
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                        {item.unit}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
                        {item.title}
                      </h2>
                      <p className="text-[13px] leading-[1.72] text-[var(--text-body)]">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {matchedProject && (
                    <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)] text-[11.5px] font-semibold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                      <span>
                        案例 {matchedProject.num} · {matchedProject.titleCn}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        查看详情
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* 02. Client & Partner Testimonials */}
        <section className="space-y-4 border-t border-[var(--border-subtle)] pt-8">
          <div className="text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[var(--text-muted)]">
            02 · CLIENT &amp; PARTNER VOICES / 客户与合作伙伴评价
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {designerBio.testimonials.map((t) => {
              const matchedProject = findProject(t.projectId);
              const initials = t.author.slice(0, 2).toUpperCase();
              return (
                <article
                  key={t.id}
                  className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 sm:p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <Quote className="w-4 h-4 text-[var(--text-muted)]" />
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-primary)]">
                        {t.badge}
                      </span>
                    </div>

                    <p className="text-[13.5px] sm:text-[14px] leading-[1.82] text-[var(--text-secondary)]">
                      {t.quote}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-[var(--bg-pill-switch)] border border-[var(--border-strong)] flex items-center justify-center text-[11px] font-bold text-[var(--text-primary)] shrink-0">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-bold text-[var(--text-primary)] truncate">
                          {t.author}
                        </div>
                        <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                          {t.role} · {t.company}
                        </div>
                      </div>
                    </div>

                    {matchedProject && (
                      <button
                        type="button"
                        onClick={() => onOpenDetail(matchedProject)}
                        className="shrink-0 rounded-full border border-[var(--border-subtle)] hover:border-[var(--border-hover)] bg-[var(--bg-chip)] px-2.5 py-1 text-[10.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>{matchedProject.num} 案例</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Bottom Bridge CTA */}
        <section className="pt-2">
          <button
            type="button"
            onClick={() => onChangeView('contact')}
            className="w-full rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] hover:border-[var(--border-hover)] p-5 sm:p-6 flex items-center justify-between gap-4 text-left group transition-all cursor-pointer"
          >
            <div>
              <div className="text-[10.5px] tracking-[0.22em] uppercase text-[var(--text-muted)]">
                COLLABORATE · 预约合作
              </div>
              <div className="text-[16px] sm:text-[18px] font-bold text-[var(--text-primary)] mt-1">
                期待为你的产品带来同样可衡量的体验突破？
              </div>
            </div>
            <span className="rounded-full bg-[var(--accent-bg)] group-hover:bg-[var(--accent-bg-hover)] text-[var(--accent-text)] px-4 py-2 text-[12px] font-bold inline-flex items-center gap-1.5 shrink-0 transition-colors">
              <span>发起合作沟通</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </button>
        </section>
      </div>
    </main>
  );
}
