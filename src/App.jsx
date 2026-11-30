import React, { useState, useEffect, useMemo } from 'react';
import { Mail, MapPin, Copy, Check, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { categories, projects, designerBio } from './data/projectsData';
import LeftSidebar from './components/LeftSidebar';
import PerspectiveCardStack from './components/PerspectiveCardStack';
import ProjectDetailView from './components/ProjectDetailView';

export default function App() {
  const [activeView, setActiveView] = useState('works'); // 'works' | 'about' | 'contact'
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(2); // Default center on 03 (matches reference 03!)
  const [showcaseMode, setShowcaseMode] = useState('stack'); // 'stack' | 'grid'
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sentMessage, setSentMessage] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const projectsCountByCat = useMemo(() => {
    const map = { all: projects.length };
    for (const cat of categories) {
      if (cat.id !== 'all') {
        map[cat.id] = projects.filter((p) => p.category === cat.id).length;
      }
    }
    return map;
  }, []);

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    setActiveIndex(catId === 'all' ? 2 : 0);
  };

  // Keyboard ArrowUp / ArrowDown navigation in stack mode
  useEffect(() => {
    if (selectedProject || activeView !== 'works' || showcaseMode !== 'stack') return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : filteredProjects.length - 1));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev < filteredProjects.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, activeView, showcaseMode, filteredProjects.length]);

  if (selectedProject) {
    return (
      <ProjectDetailView
        project={selectedProject}
        allProjects={projects}
        onBack={() => setSelectedProject(null)}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />
    );
  }

  const activeProject = filteredProjects[activeIndex] ?? filteredProjects[0];

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(designerBio.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden px-5 sm:px-8 lg:px-10 py-3 lg:py-4 flex items-center">
      <div className="mx-auto w-full max-w-[1180px] lg:h-full flex flex-col lg:flex-row gap-6 xl:gap-8 items-stretch">
        {/* Left Navigation, Category Filter & Active Index Callout */}
        <LeftSidebar
          activeView={activeView}
          onChangeView={(v) => setActiveView(v)}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          activeProject={activeProject}
          projectsCountByCat={projectsCountByCat}
          onOpenDetail={(proj) => setSelectedProject(proj)}
        />

        {/* Right Stage: Works (Perspective Stack / Grid) | About | Contact */}
        {activeView === 'works' && (
          <PerspectiveCardStack
            projects={filteredProjects}
            activeIndex={activeIndex}
            onChangeIndex={setActiveIndex}
            viewMode={showcaseMode}
            onChangeViewMode={setShowcaseMode}
            onOpenDetail={(proj) => setSelectedProject(proj)}
          />
        )}

        {activeView === 'about' && (
          <main className="flex-1 flex flex-col justify-center py-4 lg:overflow-y-auto pr-1">
            <div className="max-w-[780px] space-y-10">
              <div className="space-y-4">
                <div className="text-[10.5px] font-semibold tracking-[0.26em] uppercase text-[#8E8E8A]">
                  ABOUT &amp; CHRONOLOGY · 关于与职业履历
                </div>
                <h1 className="font-condensed text-[48px] sm:text-[62px] leading-[0.95] text-[#F5F5F3]">
                  {designerBio.nameEn} · {designerBio.nameCn}
                </h1>
                <div className="text-[14px] font-semibold text-[#D4D4D0]">{designerBio.title}</div>
                <p className="text-[15px] leading-[1.82] text-[#A5A5A0]">{designerBio.intro}</p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {designerBio.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[12px] text-[#E4E4E0]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-white/12 pt-6">
                <div className="text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[#8E8E8A] mb-3">
                  EXPERIENCE TIMELINE
                </div>
                {designerBio.timeline.map((t) => (
                  <div
                    key={t.period}
                    className="rounded-2xl bg-[#2A2A2A]/75 border border-white/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="text-[15px] font-bold text-[#F5F5F3]">
                        {t.role} <span className="text-[#8E8E8A] font-normal">· {t.company}</span>
                      </div>
                      <p className="text-[13px] text-[#A2A29D]">{t.note}</p>
                    </div>
                    <span className="text-[11.5px] font-mono text-[#8E8E8A] shrink-0">
                      {t.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </main>
        )}

        {activeView === 'contact' && (
          <main className="flex-1 flex flex-col justify-center py-4 lg:overflow-y-auto pr-1">
            <div className="max-w-[740px] space-y-8">
              <div className="space-y-3">
                <div className="text-[10.5px] font-semibold tracking-[0.26em] uppercase text-[#8E8E8A]">
                  LET&apos;S CONNECT · 联系合作
                </div>
                <h1 className="font-condensed text-[46px] sm:text-[60px] leading-[0.95] text-[#F5F5F3]">
                  INITIATE A DIALOGUE
                </h1>
                <p className="text-[14.5px] text-[#A5A5A0]">
                  {designerBio.contact.availability}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="rounded-2xl bg-[#2A2A2A]/85 border border-white/12 hover:border-white/35 p-5 text-left flex items-center justify-between transition-colors cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="text-[10px] tracking-[0.2em] uppercase text-[#8E8E8A] flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5" /> EMAIL
                    </div>
                    <div className="text-[14px] font-semibold text-[#F5F5F3]">
                      {designerBio.contact.email}
                    </div>
                  </div>
                  <span className="text-[11.5px] text-[#B8B8B3] flex items-center gap-1">
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> 已复制
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> 复制
                      </>
                    )}
                  </span>
                </button>

                <div className="rounded-2xl bg-[#2A2A2A]/85 border border-white/12 p-5 space-y-1">
                  <div className="text-[10px] tracking-[0.2em] uppercase text-[#8E8E8A] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> LOCATION &amp; WECHAT
                  </div>
                  <div className="text-[14px] font-semibold text-[#F5F5F3]">
                    {designerBio.contact.location}
                  </div>
                  <div className="text-[12px] text-[#9A9A95]">
                    微信：{designerBio.contact.wechat}
                  </div>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSentMessage(true);
                  setTimeout(() => setSentMessage(false), 3000);
                }}
                className="rounded-2xl bg-[#262626] border border-white/12 p-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    required
                    placeholder="你的称呼 / 团队"
                    className="w-full rounded-xl bg-[#1D1D1D] border border-white/12 px-4 py-3 text-[13.5px] text-white placeholder-[#767672] focus:outline-none focus:border-white/40"
                  />
                  <input
                    type="email"
                    required
                    placeholder="联系邮箱或微信"
                    className="w-full rounded-xl bg-[#1D1D1D] border border-white/12 px-4 py-3 text-[13.5px] text-white placeholder-[#767672] focus:outline-none focus:border-white/40"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="简要说明合作需求、岗位方向或预约完整作品集讲解..."
                  className="w-full rounded-xl bg-[#1D1D1D] border border-white/12 px-4 py-3 text-[13.5px] text-white placeholder-[#767672] focus:outline-none focus:border-white/40 resize-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#F2F2F0] hover:bg-white text-[#1B1B1B] px-6 py-3 text-[13px] font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {sentMessage ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      消息已发送，我会尽快回复
                    </>
                  ) : (
                    <>
                      发送合作邀请
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
