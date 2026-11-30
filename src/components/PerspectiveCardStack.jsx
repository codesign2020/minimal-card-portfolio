import React, { useRef } from 'react';
import { ArrowUpRight, ChevronUp, ChevronDown, Layers, LayoutGrid } from 'lucide-react';

export default function PerspectiveCardStack({
  projects,
  activeIndex,
  onChangeIndex,
  viewMode,
  onChangeViewMode,
  onOpenDetail,
  theme = 'dark',
}) {
  const wheelLockRef = useRef(0);
  const isLight = theme === 'light';

  const handleWheel = (e) => {
    if (viewMode !== 'stack' || projects.length <= 1) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 260) return;

    if (Math.abs(e.deltaY) > 18) {
      wheelLockRef.current = now;
      if (e.deltaY > 0) {
        onChangeIndex(activeIndex < projects.length - 1 ? activeIndex + 1 : 0);
      } else {
        onChangeIndex(activeIndex > 0 ? activeIndex - 1 : projects.length - 1);
      }
    }
  };

  const goPrev = () => {
    if (projects.length <= 1) return;
    onChangeIndex(activeIndex > 0 ? activeIndex - 1 : projects.length - 1);
  };

  const goNext = () => {
    if (projects.length <= 1) return;
    onChangeIndex(activeIndex < projects.length - 1 ? activeIndex + 1 : 0);
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row items-stretch justify-between gap-4 xl:gap-6 lg:h-full">
      {/* Center Showcase Stage */}
      <div className="flex-1 flex flex-col justify-center">
        {viewMode === 'stack' ? (
          <div
            onWheel={handleWheel}
            className="relative w-full h-[640px] sm:h-[760px] lg:h-[92vh] flex items-center justify-center overflow-visible select-none"
          >
            {projects.map((proj, idx) => {
              let diff = idx - activeIndex;
              if (projects.length >= 5) {
                const half = Math.floor(projects.length / 2);
                if (diff > half) diff -= projects.length;
                else if (diff < -half) diff += projects.length;
              }
              const absDiff = Math.abs(diff);

              if (absDiff > 2) return null;

              const isCenter = diff === 0;
              let transformStr = 'translate3d(0, 0, 0) perspective(560px) rotateX(0deg) scale(1)';
              let sizeCls =
                'w-[min(88vw,560px)] xl:w-[630px] h-[36vh] min-h-[270px] max-h-[390px] rounded-[22px]';
              let blur = 0;
              let brightness = 1;
              let opacity = 1;
              let zIndex = 30;
              let transformOrigin = 'center center';
              let shadowCls = isLight
                ? 'shadow-[0_24px_55px_rgba(24,24,20,0.22)] ring-1 ring-black/10'
                : 'shadow-[0_26px_65px_rgba(0,0,0,0.82)] ring-1 ring-white/15';

              if (diff === -1) {
                transformStr =
                  'translateY(-24.5vh) perspective(540px) rotateX(-28deg) scaleX(0.95)';
                sizeCls =
                  'w-[min(86vw,545px)] xl:w-[615px] h-[19.5vh] min-h-[145px] max-h-[210px] rounded-[18px]';
                blur = 0.9;
                brightness = isLight ? 0.94 : 0.84;
                opacity = isLight ? 0.94 : 0.96;
                zIndex = 20;
                transformOrigin = 'center bottom';
                shadowCls = isLight
                  ? 'shadow-[0_14px_34px_rgba(24,24,20,0.15)] ring-1 ring-black/8'
                  : 'shadow-[0_-10px_35px_rgba(0,0,0,0.65),0_20px_45px_rgba(0,0,0,0.75)]';
              } else if (diff === 1) {
                transformStr =
                  'translateY(24.5vh) perspective(540px) rotateX(28deg) scaleX(0.95)';
                sizeCls =
                  'w-[min(86vw,545px)] xl:w-[615px] h-[19.5vh] min-h-[145px] max-h-[210px] rounded-[18px]';
                blur = 0.9;
                brightness = isLight ? 0.94 : 0.84;
                opacity = isLight ? 0.94 : 0.96;
                zIndex = 20;
                transformOrigin = 'center top';
                shadowCls = isLight
                  ? 'shadow-[0_14px_34px_rgba(24,24,20,0.15)] ring-1 ring-black/8'
                  : 'shadow-[0_18px_45px_rgba(0,0,0,0.75)]';
              } else if (diff === -2) {
                transformStr =
                  'translateY(-36.5vh) perspective(520px) rotateX(-34deg) scaleX(0.90)';
                sizeCls =
                  'w-[min(82vw,520px)] xl:w-[590px] h-[16.5vh] min-h-[125px] max-h-[180px] rounded-[18px]';
                blur = 2.2;
                brightness = isLight ? 0.87 : 0.68;
                opacity = isLight ? 0.86 : 0.9;
                zIndex = 10;
                transformOrigin = 'center bottom';
                shadowCls = isLight
                  ? 'shadow-[0_10px_26px_rgba(24,24,20,0.11)] ring-1 ring-black/6'
                  : 'shadow-[0_14px_35px_rgba(0,0,0,0.6)]';
              } else if (diff === 2) {
                transformStr =
                  'translateY(36.5vh) perspective(520px) rotateX(34deg) scaleX(0.90)';
                sizeCls =
                  'w-[min(82vw,520px)] xl:w-[590px] h-[16.5vh] min-h-[125px] max-h-[180px] rounded-[18px]';
                blur = 2.2;
                brightness = isLight ? 0.87 : 0.68;
                opacity = isLight ? 0.86 : 0.9;
                zIndex = 10;
                transformOrigin = 'center top';
                shadowCls = isLight
                  ? 'shadow-[0_10px_26px_rgba(24,24,20,0.11)] ring-1 ring-black/6'
                  : 'shadow-[0_14px_35px_rgba(0,0,0,0.6)]';
              }

              return (
                <div
                  key={proj.id}
                  onClick={() => {
                    if (isCenter) {
                      onOpenDetail(proj);
                    } else {
                      onChangeIndex(idx);
                    }
                  }}
                  style={{
                    transform: transformStr,
                    transformOrigin,
                    zIndex,
                    opacity,
                    filter: `blur(${blur}px) brightness(${brightness})`,
                  }}
                  className={`stack-card-3d absolute overflow-hidden cursor-pointer group ${sizeCls} ${shadowCls}`}
                >
                  <img
                    src={proj.coverImg}
                    alt={proj.titleCn}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Subtle Dark Bottom Gradient + Hover Detail Cue on Center Card */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent transition-opacity duration-300 flex flex-col justify-between p-5 ${
                      isCenter ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-[10px] font-semibold tracking-[0.16em] uppercase text-white/90 border border-white/15">
                        {proj.num} · {proj.categoryLabel}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white text-[#1B1B1B] flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0 transition-all">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <div className="text-[16px] sm:text-[18px] font-bold text-white leading-snug">
                          {proj.titleCn}
                        </div>
                        <div className="text-[11.5px] text-white/75 line-clamp-1 mt-0.5">
                          {proj.subtitle}
                        </div>
                      </div>
                      <span className="shrink-0 text-[11px] font-semibold tracking-wider text-white/90 bg-white/15 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
                        详情 ↗
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Clean 2-Column Card Grid Mode */
          <div className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-5 max-h-[78vh] overflow-y-auto pr-1">
            {projects.map((proj, idx) => (
              <article
                key={proj.id}
                onClick={() => {
                  onChangeIndex(idx);
                  onOpenDetail(proj);
                }}
                className="group rounded-[18px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-hover)] overflow-hidden cursor-pointer transition-all hover:-translate-y-1 flex flex-col shadow-sm"
              >
                <div className="aspect-[16/10] overflow-hidden relative bg-[var(--bg-input)]">
                  <img
                    src={proj.coverImg}
                    alt={proj.titleCn}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-bold tracking-[0.14em] text-white/90">
                    {proj.num} · {proj.categoryLabel}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2.5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[15.5px] font-bold text-[var(--text-primary)]">
                        {proj.titleCn}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] shrink-0 transition-colors" />
                    </div>
                    <p className="text-[12px] text-[var(--text-body)] mt-1 line-clamp-2 leading-relaxed">
                      {proj.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-faint)] pt-2 border-t border-[var(--border-subtle)]">
                    <span>
                      {proj.metrics[0].value} {proj.metrics[0].label}
                    </span>
                    <span>{proj.year}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Far-Right Architectural Framing Column */}
      <div className="w-full lg:w-[125px] xl:w-[135px] shrink-0 flex lg:flex-col items-center lg:items-end justify-between py-3 gap-4">
        {/* Top-Right EST. 2026 + Stack/Grid Mode Switch */}
        <div className="flex lg:flex-col items-center lg:items-end gap-4">
          <div className="text-right space-y-1.5">
            <div className="text-[10px] tracking-[0.26em] uppercase text-[var(--text-muted)] leading-relaxed">
              EST.
              <br />
              2026
            </div>
            <div className="w-6 h-[1px] bg-[var(--hairline)] ml-auto" />
          </div>

          <div className="inline-flex rounded-full bg-[var(--bg-pill-switch)] border border-[var(--border-subtle)] p-0.5">
            <button
              type="button"
              onClick={() => onChangeViewMode('stack')}
              title="3D 层叠卡片视图"
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition-colors cursor-pointer ${
                viewMode === 'stack'
                  ? 'bg-[var(--accent-bg)] text-[var(--accent-text)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Layers className="w-3 h-3" />
              层叠
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('grid')}
              title="卡片网格视图"
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[var(--accent-bg)] text-[var(--accent-text)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <LayoutGrid className="w-3 h-3" />
              网格
            </button>
          </div>
        </div>

        {/* Mid-Right Vertical Line + "MORE THAN A LOOK" */}
        <div className="hidden lg:flex items-center gap-4 my-auto">
          <div className="w-[1px] h-28 bg-[var(--border-strong)]" />
          <div className="text-[9.5px] tracking-[0.28em] uppercase text-[var(--text-muted)] leading-[2.1]">
            MORE
            <br />
            THAN
            <br />
            A
            <br />
            LOOK
          </div>
        </div>

        {/* Bottom-Right Stack Controls + "DESIGN MOVES / IDEAS STAY" */}
        <div className="flex lg:flex-col items-center lg:items-end gap-4">
          {viewMode === 'stack' && projects.length > 1 && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="上一张作品卡片"
                className="w-8 h-8 rounded-full border border-[var(--border-strong)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-chip)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-mono text-[var(--text-muted)] px-1">
                {String(activeIndex + 1).padStart(2, '0')}/{String(projects.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={goNext}
                aria-label="下一张作品卡片"
                className="w-8 h-8 rounded-full border border-[var(--border-strong)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-chip)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="hidden sm:block text-right space-y-2">
            <div className="text-[9.5px] tracking-[0.26em] uppercase text-[var(--text-muted)] leading-[1.9]">
              DESIGN
              <br />
              MOVES
              <br />
              IDEAS
              <br />
              STAY
            </div>
            <div className="w-6 h-[1px] bg-[var(--hairline)] ml-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}
