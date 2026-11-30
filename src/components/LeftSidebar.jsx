import React from 'react';
import { ArrowRight } from 'lucide-react';
import { categories } from '../data/projectsData';

export default function LeftSidebar({
  activeView,
  onChangeView,
  activeCategory,
  onSelectCategory,
  activeProject,
  projectsCountByCat,
  onOpenDetail,
}) {
  return (
    <aside className="w-full lg:w-[220px] xl:w-[235px] shrink-0 flex flex-col justify-between lg:h-full py-3">
      {/* Top Section: Hairline + Primary Menu + Category Filter */}
      <div className="space-y-8">
        <div className="space-y-5">
          <div className="w-8 h-[1px] bg-white/55" />

          {/* Primary Navigation Menu */}
          <nav aria-label="主菜单" className="space-y-1.5">
            {[
              { id: 'works', cn: '作品展示', en: 'WORKS' },
              { id: 'about', cn: '关于履历', en: 'ABOUT' },
              { id: 'contact', cn: '联系合作', en: 'CONTACT' },
            ].map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeView(item.id)}
                  className={`w-full flex items-center justify-between text-left py-1 transition-all cursor-pointer group ${
                    isActive ? 'text-[#F5F5F3]' : 'text-[#8C8C88] hover:text-[#D4D4D0]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`h-[1px] transition-all duration-300 ${
                        isActive ? 'w-4 bg-[#F5F5F3]' : 'w-0 bg-white/40 group-hover:w-2.5'
                      }`}
                    />
                    <span className="text-[12.5px] font-semibold tracking-wide">{item.cn}</span>
                  </span>
                  <span className="text-[10px] tracking-[0.22em] uppercase opacity-70">
                    {item.en}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Category Filter Block (Exact Top-Left PEOPLE/PLACES/STORIES/STYLE Rhythm) */}
        {activeView === 'works' && (
          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="text-[9.5px] font-semibold tracking-[0.26em] uppercase text-[#767672]">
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
                          ? 'text-[#F5F5F3] font-semibold'
                          : 'text-[#868682] hover:text-[#D5D5D1]'
                      }`}
                    >
                      <span className="text-[11px] tracking-[0.2em] uppercase">
                        {cat.labelCn}
                      </span>
                      <span
                        className={`text-[10px] font-mono ${
                          isSelected ? 'text-[#F5F5F3]' : 'text-[#6A6A66]'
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

      {/* Middle-Lower Active Project Callout Block (Exact 03 / — / URBAN CULTURE / Metadata Layout) */}
      {activeView === 'works' && activeProject ? (
        <div className="my-8 lg:my-0 space-y-4">
          <div className="font-condensed text-[78px] xl:text-[92px] leading-[0.84] text-[#969692] tracking-tight select-none">
            {activeProject.num}
          </div>

          <div className="w-9 h-[1px] bg-white/45" />

          <div className="space-y-1.5">
            <div className="font-condensed text-[42px] xl:text-[50px] leading-[0.92] uppercase text-[#F5F5F3] tracking-wide">
              {activeProject.titleEn}
            </div>
            <h2 className="text-[15px] font-bold text-[#E6E6E2] leading-snug pt-0.5">
              {activeProject.titleCn}
            </h2>
          </div>

          <div className="space-y-1 text-[10px] tracking-[0.22em] uppercase text-[#8E8E8A] leading-relaxed pt-1">
            <div>{activeProject.categoryLabel}</div>
            <div className="truncate">{activeProject.platform}</div>
            <div>YEAR · {activeProject.year}</div>
          </div>

          <button
            type="button"
            onClick={() => onOpenDetail(activeProject)}
            className="mt-2 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#F5F5F3] border-b border-white/40 pb-1 hover:border-white hover:gap-3 transition-all cursor-pointer"
          >
            <span>查看作品详情</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="hidden lg:block my-auto space-y-3 text-[#8C8C88]">
          <div className="font-condensed text-[56px] leading-none text-[#7E7E7A]">2026</div>
          <div className="w-8 h-[1px] bg-white/35" />
          <p className="text-[11px] tracking-[0.2em] uppercase leading-relaxed">
            PRODUCT DESIGN
            <br />
            SYSTEMS &amp; CRAFT
            <br />
            SHANGHAI · REMOTE
          </p>
        </div>
      )}

      {/* Bottom Subtle Signature */}
      <div className="hidden lg:block text-[10px] tracking-[0.24em] uppercase text-[#6D6D69]">
        LIN ZHIYUAN · PORTFOLIO
      </div>
    </aside>
  );
}
