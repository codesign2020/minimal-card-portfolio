import React, { useState, useEffect, useMemo } from 'react';
import { Mail, MapPin, Copy, Check, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { categories, projects, designerBio } from './data/projectsData';
import LeftSidebar from './components/LeftSidebar';
import PerspectiveCardStack from './components/PerspectiveCardStack';
import ProjectDetailView from './components/ProjectDetailView';
import AboutCareerView from './components/AboutCareerView';
import ImpactTestimonialsView from './components/ImpactTestimonialsView';
import { PlatformIcon } from './components/SocialIcons';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') || 'dark';
    }
    return 'dark';
  });

  const [activeView, setActiveView] = useState('works'); // 'works' | 'about' | 'impact' | 'contact'
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(2); // Default center on 03
  const [showcaseMode, setShowcaseMode] = useState('stack'); // 'stack' | 'grid'
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sentMessage, setSentMessage] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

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
        theme={theme}
        onToggleTheme={toggleTheme}
        testimonials={designerBio.testimonials}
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
        {/* Left Navigation, Theme Switch, Category Filter, Active Index & External Links */}
        <LeftSidebar
          activeView={activeView}
          onChangeView={(v) => setActiveView(v)}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          activeProject={activeProject}
          projectsCountByCat={projectsCountByCat}
          onOpenDetail={(proj) => setSelectedProject(proj)}
          theme={theme}
          onToggleTheme={toggleTheme}
          socialLinks={designerBio.socialLinks}
        />

        {/* Right Stage: Works | Career | Impact & Testimonials | Contact */}
        {activeView === 'works' && (
          <PerspectiveCardStack
            projects={filteredProjects}
            activeIndex={activeIndex}
            onChangeIndex={setActiveIndex}
            viewMode={showcaseMode}
            onChangeViewMode={setShowcaseMode}
            onOpenDetail={(proj) => setSelectedProject(proj)}
            theme={theme}
          />
        )}

        {activeView === 'about' && (
          <AboutCareerView
            designerBio={designerBio}
            onChangeView={(v) => setActiveView(v)}
          />
        )}

        {activeView === 'impact' && (
          <ImpactTestimonialsView
            designerBio={designerBio}
            projects={projects}
            onOpenDetail={(proj) => setSelectedProject(proj)}
            onChangeView={(v) => setActiveView(v)}
          />
        )}

        {activeView === 'contact' && (
          <main className="flex-1 lg:h-full lg:overflow-y-auto py-4 lg:py-6 pr-1 sm:pr-3">
            <div className="max-w-[780px] space-y-8 pb-12">
              <div className="space-y-3">
                <div className="text-[10.5px] font-semibold tracking-[0.26em] uppercase text-[var(--text-muted)]">
                  LET&apos;S CONNECT · 联系合作与外部主页
                </div>
                <h1 className="font-condensed text-[46px] sm:text-[60px] leading-[0.95] text-[var(--text-primary)]">
                  INITIATE A DIALOGUE
                </h1>
                <p className="text-[14.5px] text-[var(--text-body)]">
                  {designerBio.contact.availability}
                </p>
              </div>

              {/* Direct Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-hover)] p-5 text-left flex items-center justify-between transition-colors cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="text-[10px] tracking-[0.2em] uppercase text-[var(--text-muted)] flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5" /> EMAIL
                    </div>
                    <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                      {designerBio.contact.email}
                    </div>
                  </div>
                  <span className="text-[11.5px] text-[var(--text-secondary)] flex items-center gap-1">
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" /> 已复制
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> 复制
                      </>
                    )}
                  </span>
                </button>

                <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-1">
                  <div className="text-[10px] tracking-[0.2em] uppercase text-[var(--text-muted)] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> LOCATION &amp; WECHAT
                  </div>
                  <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                    {designerBio.contact.location}
                  </div>
                  <div className="text-[12px] text-[var(--text-muted)]">
                    微信：{designerBio.contact.wechat}
                  </div>
                </div>
              </div>

              {/* External Design Communities & Inspiration Links */}
              <section className="space-y-3.5">
                <div className="text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[var(--text-muted)]">
                  EXTERNAL PORTFOLIOS &amp; INSPIRATION · 设计社区与灵感主页
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {designerBio.socialLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-hover)] p-4 flex flex-col justify-between gap-3 transition-all hover:-translate-y-0.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-full bg-[var(--bg-chip)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)]">
                            <PlatformIcon id={link.id} className="w-4 h-4" />
                          </span>
                          <div>
                            <div className="text-[13.5px] font-bold text-[var(--text-primary)]">
                              {link.name}
                            </div>
                            <div className="text-[11px] text-[var(--text-muted)]">
                              {link.handle}
                            </div>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] shrink-0 transition-colors" />
                      </div>

                      <p className="text-[12px] leading-relaxed text-[var(--text-body)]">
                        {link.desc}
                      </p>

                      <div className="text-[10.5px] font-mono text-[var(--text-faint)] pt-2 border-t border-[var(--border-subtle)]">
                        {link.stats}
                      </div>
                    </a>
                  ))}
                </div>
              </section>

              {/* Inquiry Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSentMessage(true);
                  setTimeout(() => setSentMessage(false), 3000);
                }}
                className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    required
                    placeholder="你的称呼 / 团队"
                    className="w-full rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] px-4 py-3 text-[13.5px] text-[var(--text-primary)] placeholder-[var(--text-faint)] focus:outline-none focus:border-[var(--border-hover)]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="联系邮箱或微信"
                    className="w-full rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] px-4 py-3 text-[13.5px] text-[var(--text-primary)] placeholder-[var(--text-faint)] focus:outline-none focus:border-[var(--border-hover)]"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="简要说明合作需求、岗位方向或预约完整作品集讲解..."
                  className="w-full rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] px-4 py-3 text-[13.5px] text-[var(--text-primary)] placeholder-[var(--text-faint)] focus:outline-none focus:border-[var(--border-hover)] resize-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[var(--accent-bg)] hover:bg-[var(--accent-bg-hover)] text-[var(--accent-text)] px-6 py-3 text-[13px] font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {sentMessage ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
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
