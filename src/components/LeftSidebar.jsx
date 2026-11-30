import React from 'react';
import { ArrowRight, Sun, Moon } from 'lucide-react';
import { categories } from '../data/projectsData';
import { PlatformIcon } from './SocialIcons';

export default function LeftSidebar({
  activeView,
  onChangeView,
  activeCategory,
  onSelectCategory,
  activeProject,
  projectsCountByCat,
  onOpenDetail,
  theme,
  onToggleTheme,
  socialLinks = [],
}) {
  const isLight = theme === 'light';

  return (
    <aside className="w-full lg:w-[225px] xl:w-[240px] shrink-0 flex flex-col justify-between lg:h-full py-3">
      {/* Top Section: Hairline + Theme Switch + Primary Menu + Category Filter */}
      <div className="space-y-7">
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div className="w-8 h-[1px] bg-[var(--hairline)]" />

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isLight ? '切换至暗色模式' : '切换至亮色模式'}
              title={isLight ? '切换至暗色模式' : '切换至亮色模式'}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-pill-switch)] border border-[var(--border-subtle)] hover:border-[var(--border-hover)] px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {isLight ? (
                <>
                  <Sun className="w-3 h-3" />
                  <span>LIGHT · 亮色</span>
                </>
              ) : (
                <>
                  <Moon className="w-3 h-3" />
                  <span>DARK · 暗色</span>
                </>
              )}
            </button>
          </div>

          {/* Primary Navigation Menu */}
          <nav aria-label="主菜单" className="space-y-1.5">
            {[
              { id: 'works', cn: '作品展示', en: 'WORKS' },
              { id: 'about', cn: '关于履历', en: 'CAREER' },
              { id: 'impact', cn: '成果口碑', en: 'IMPACT' },
              { id: 'contact', cn: '联系合作', en: 'CONTACT' },
            ].map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeView(item.id)}
                  className={`w-full flex items-center justify-between text-left py-1 transition-all cursor-pointer group ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`h-[1px] transition-all duration-300 ${
                        isActive
                          ? 'w-4 bg-[var(--text-primary)]'
                          : 'w-0 bg-[var(--hairline)] group-hover:w-2.5'
                      }`}
                    />
                    <span className="text-[12.5px] font-semibold tracking-wide">{item.cn}</span>
                  </span>
                  <span className="text-[10px] tracking-[0.22em] uppercase opacity-75">
                    {item.en}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Category Filter Block */}
        {activeView === 'works' && (
          <div className="space-y-2.5 pt-2.5 border-t border-[var(--border-subtle)]">
            <div className="text-[9.5px] font-semibold tracking-[0.26em] uppercase text-[var(--text-faint)]">
              CATEGORIES · 作品分类
            </div>
            <ul className="space-y-1.5">
              {categories.map((cat) => {
                const isSelected = activeCategory === cat.id;
                const count = projectsCountByCat[cat.id] ?? 0;
                return (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(cat.id)}
                      className={`w-full flex items-center justify-between text-left py-0.5 transition-colors cursor-pointer ${
                        isSelected
                          ? 'text-[var(--text-primary)] font-semibold'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                      }`}
                    >
                      <span className="text-[11px] tracking-[0.2em] uppercase">
                        {cat.labelCn}
                      </span>
                      <span
                        className={`text-[10px] font-mono ${
                          isSelected ? 'text-[var(--text-primary)]' : 'text-[var(--text-faint)]'
                        }`}
                      >
                        {String(count).padStart(2, '0')}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Middle-Lower Active Project Callout or Contextual View Callout */}
      {activeView === 'works' && activeProject ? (
        <div className="my-8 lg:my-0 space-y-4">
          <div className="font-condensed text-[78px] xl:text-[92px] leading-[0.84] text-[var(--text-ghost-num)] tracking-tight select-none">
            {activeProject.num}
          </div>

          <div className="w-9 h-[1px] bg-[var(--hairline)]" />

          <div className="space-y-1.5">
            <div className="font-condensed text-[42px] xl:text-[50px] leading-[0.92] uppercase text-[var(--text-primary)] tracking-wide">
              {activeProject.titleEn}
            </div>
            <h2 className="text-[15px] font-bold text-[var(--text-secondary)] leading-snug pt-0.5">
              {activeProject.titleCn}
            </h2>
          </div>

          <div className="space-y-1 text-[10px] tracking-[0.22em] uppercase text-[var(--text-muted)] leading-relaxed pt-1">
            <div>{activeProject.categoryLabel}</div>
            <div className="truncate">{activeProject.platform}</div>
            <div>YEAR · {activeProject.year}</div>
          </div>

          <button
            type="button"
            onClick={() => onOpenDetail(activeProject)}
            className="mt-2 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] uppercase text-[var(--text-primary)] border-b border-[var(--hairline)] pb-1 hover:border-[var(--text-primary)] hover:gap-3 transition-all cursor-pointer"
          >
            <span>查看作品详情</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="hidden lg:block my-auto space-y-3 text-[var(--text-muted)]">
          <div className="font-condensed text-[56px] leading-none text-[var(--text-ghost-num)]">
            {activeView === 'about'
              ? '06+'
              : activeView === 'impact'
                ? '4.9★'
                : '2026'}
          </div>
          <div className="w-8 h-[1px] bg-[var(--hairline)]" />
          <p className="text-[11px] tracking-[0.2em] uppercase leading-relaxed">
            {activeView === 'about' ? (
              <>
                YEARS OF CRAFT
                <br />
                SYSTEMS &amp; AI UX
                <br />
                SHANGHAI · BEIJING
              </>
            ) : activeView === 'impact' ? (
              <>
                PROVEN IMPACT
                <br />
                CLIENT ENDORSED
                <br />
                SHIPPED METRICS
              </>
            ) : (
              <>
                OPEN DIALOGUE
                <br />
                DESIGN ADVISORY
                <br />
                SHANGHAI · REMOTE
              </>
            )}
          </p>
        </div>
      )}

      {/* Bottom External Links Dock & Signature */}
      <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)] lg:border-t-0 lg:pt-0">
        {socialLinks.length > 0 && (
          <div className="flex items-center flex-wrap gap-1.5" aria-label="外部设计主页">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`${link.name} (${link.handle})`}
                aria-label={`${link.name} ${link.handle}`}
                className="w-8 h-8 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-chip)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-surface-elevated)] text-[var(--text-muted)] hover:text-[var(--text-primary)] flex items-center justify-center transition-all"
              >
                <PlatformIcon id={link.id} className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        )}

        <div className="hidden lg:block text-[10px] tracking-[0.24em] uppercase text-[var(--text-faint)]">
          LIN ZHIYUAN · PORTFOLIO
        </div>
      </div>
    </aside>
  );
}
