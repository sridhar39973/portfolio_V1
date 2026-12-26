import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, ChevronUp, Layers, Pause, Play } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../types/portfolio';

const AUTO_ADVANCE_MS = 5000;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

interface ProjectsShowcaseProps {
  projects: ProjectItem[];
  allProjectsCount: number;
  activeFilter: ProjectCategory;
  advanceRequest?: { projectId: string; token: number } | null;
  onResetFilter: () => void;
  onOpenModal: (project: ProjectItem) => void;
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({
  projects,
  allProjectsCount,
  activeFilter,
  advanceRequest,
  onResetFilter,
  onOpenModal,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const detailPanelRef = useRef<HTMLDivElement>(null);
  const pendingScrollIdRef = useRef<string | null>(null);

  const [selectedId, setSelectedId] = useState<string | null>(projects[0]?.id ?? null);
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [isLaptop, setIsLaptop] = useState<boolean>(
    () => typeof window !== 'undefined' && window.innerWidth >= 1024
  );
  const [isInView, setIsInView] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(
    () => !prefersReducedMotion()
  );
  const [cycleKey, setCycleKey] = useState(0);
  const [manualResetCount, setManualResetCount] = useState(0);

  // Sync selected project whenever filter changes so there is always a valid active project
  useEffect(() => {
    if (projects.length === 0) return;
    if (selectedId !== null && !projects.some((project) => project.id === selectedId)) {
      setSelectedId(projects[0].id);
      setActiveStageIndex(0);
    }
  }, [projects, selectedId]);

  const scrollCardIntoView = (id: string) => {
    if (typeof window === 'undefined' || window.innerWidth >= 768) return;
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
    window.setTimeout(() => {
      const cardEl = cardRefs.current[id];
      if (!cardEl) return;
      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 56;
      const rect = cardEl.getBoundingClientRect();
      const targetTop = Math.max(0, window.scrollY + rect.top - headerHeight - 8);
      window.scrollTo({ top: targetTop, behavior });
    }, 60);
  };

  useEffect(() => {
    const id = pendingScrollIdRef.current;
    if (!id || selectedId !== id) return;
    pendingScrollIdRef.current = null;
    scrollCardIntoView(id);
  }, [selectedId]);

  // On phone (<768px), closing a project's case study advances to the next project card
  const lastHandledTokenRef = useRef<number>(0);
  useEffect(() => {
    if (!advanceRequest || advanceRequest.token === lastHandledTokenRef.current) return;
    lastHandledTokenRef.current = advanceRequest.token;
    if (typeof window === 'undefined' || window.innerWidth >= 768) return;

    const currentIndex = projects.findIndex((p) => p.id === advanceRequest.projectId);
    if (currentIndex !== -1 && currentIndex < projects.length - 1) {
      const nextProject = projects[currentIndex + 1];
      pendingScrollIdRef.current = nextProject.id;
      setSelectedId(nextProject.id);
      setActiveStageIndex(0);
    }
  }, [advanceRequest, projects]);

  const activeProject =
    projects.find((project) => project.id === selectedId) ?? projects[0] ?? null;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setIsLaptop(window.innerWidth >= 1024);
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      !isLaptop ||
      !isAutoPlay ||
      !isInView ||
      projects.length <= 1 ||
      prefersReducedMotion()
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      if (window.innerWidth < 1024) return;
      setSelectedId((prev) => {
        const idx = prev === null ? 0 : projects.findIndex((p) => p.id === prev);
        const nextIdx = idx === -1 ? 0 : (idx + 1) % projects.length;
        return projects[nextIdx].id;
      });
      setActiveStageIndex(0);
      setCycleKey((prev) => prev + 1);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isLaptop, isAutoPlay, isInView, projects, manualResetCount]);

  const handleSelectProject = (projectId: string) => {

    if (typeof window === 'undefined') {
      setSelectedId(projectId);
      setActiveStageIndex(0);
      return;
    }

    const width = window.innerWidth;
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';

    if (width < 768) {
      if (selectedId === projectId) {
        const currentIndex = projects.findIndex((p) => p.id === projectId);
        if (currentIndex !== -1 && currentIndex < projects.length - 1) {
          const nextProject = projects[currentIndex + 1];
          pendingScrollIdRef.current = nextProject.id;
          setSelectedId(nextProject.id);
          setActiveStageIndex(0);
        } else {
          pendingScrollIdRef.current = null;
          setSelectedId(null);
        }
      } else {
        pendingScrollIdRef.current = projectId;
        setSelectedId(projectId);
        setActiveStageIndex(0);
      }
      return;
    }

    setSelectedId(projectId);
    setActiveStageIndex(0);
    setCycleKey((prev) => prev + 1);
    setManualResetCount((prev) => prev + 1);

    if (width < 1024) {
      window.setTimeout(() => {
        const detailEl = detailPanelRef.current;
        if (!detailEl) return;
        const rect = detailEl.getBoundingClientRect();
        const headerHeight = 64;
        if (rect.top < headerHeight || rect.bottom > window.innerHeight) {
          detailEl.scrollIntoView({ behavior, block: 'nearest' });
        }
      }, 60);
    }
  };

  const handleSelectStage = (stageIndex: number) => {
    setActiveStageIndex(stageIndex);
  };

  const activeIndex = activeProject
    ? Math.max(
        0,
        projects.findIndex((p) => p.id === activeProject.id)
      )
    : 0;
  const safeStageIndex = activeProject
    ? Math.min(activeStageIndex, Math.max(0, activeProject.architectureSteps.length - 1))
    : 0;

  return (
    <div
      ref={containerRef}
      className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5 lg:p-4 2xl:p-6"
    >
      {projects.length === 0 || !activeProject ? (
        <div className="p-8 text-center">
          <p className="text-sm text-[var(--ink-secondary)]">
            No projects match this filter right now.
          </p>
          <button
            type="button"
            onClick={onResetFilter}
            className="mt-4 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)] transition-colors"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div key={activeFilter} className="animate-panel-fade">
          {/* Showcase Card Header */}
          <div className="flex flex-col gap-1 border-b border-[var(--line)] pb-3 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-display text-base font-semibold tracking-tight text-[var(--ink)] md:text-lg">
              Interactive Project Breakdown
            </h3>
            <div className="hidden items-center gap-3 md:flex">
              <span className="font-mono text-xs font-medium text-[var(--accent-text)]">
                Showing {projects.length} of {allProjectsCount} · Full details without truncation
              </span>
              {projects.length > 1 && (
                <button
                  type="button"
                  onClick={() => setIsAutoPlay((prev) => !prev)}
                  aria-pressed={isAutoPlay}
                  className="hidden lg:inline-flex items-center gap-1.5 rounded-md border border-[var(--line-strong)] bg-[var(--canvas)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                >
                  {isAutoPlay ? (
                    <>
                      <Pause className="h-3 w-3 shrink-0" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 shrink-0" />
                      <span>Auto-play</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Project Selector Cards Row (Accordion on phone <768px, 2-col grid on iPad, dynamic grid on laptop) */}
          <div
            className={`mt-3.5 flex flex-col gap-3 md:grid md:grid-cols-2 ${
              projects.length === 1
                ? 'lg:grid-cols-1'
                : projects.length === 2
                  ? 'lg:grid-cols-2'
                  : projects.length === 3
                    ? 'lg:grid-cols-3'
                    : 'lg:grid-cols-4'
            }`}
          >
            {projects.map((project, index) => {
              const isSelected = project.id === selectedId;
              const isDesktopSelected = project.id === activeProject.id;

              return (
                <div
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[project.id] = el;
                  }}
                  className="flex flex-col md:contents"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectProject(project.id)}
                    aria-pressed={isSelected}
                    aria-expanded={isSelected}
                    className={`group relative flex min-h-[60px] flex-col justify-between overflow-hidden border p-4 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-[var(--accent-text)] focus-visible:outline-offset-2 md:min-h-[82px] md:rounded-xl md:p-3.5 md:hover:-translate-y-0.5 2xl:min-h-[92px] 2xl:p-4 ${
                      isSelected
                        ? 'rounded-t-xl border-b-0 border-[var(--accent)] dark:border-[#3B82F6] bg-[var(--surface-subtle)] md:border-b md:shadow-[0_0_24px_-8px_var(--accent-glow)] md:-translate-y-0.5'
                        : isDesktopSelected
                          ? 'rounded-xl border-[var(--line)] bg-[var(--canvas)] hover:border-[var(--line-strong)] md:border-[var(--accent)] md:dark:border-[#3B82F6] md:bg-[var(--surface-subtle)] md:shadow-[0_0_24px_-8px_var(--accent-glow)] md:-translate-y-0.5'
                          : 'rounded-xl border-[var(--line)] bg-[var(--canvas)] hover:border-[var(--line-strong)]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-medium tabular-nums md:text-xs ${
                          isSelected
                            ? 'text-[var(--accent-text)]'
                            : 'text-[var(--ink-muted)] dark:text-zinc-400'
                        }`}
                      >
                        0{index + 1} · {project.year}
                      </span>
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="truncate text-[11px] font-medium text-[var(--ink-muted)] dark:text-zinc-400">
                          {project.category}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-[1.5px] bg-transparent md:hidden ${
                            isSelected
                              ? 'border-[var(--accent-border)] text-[var(--accent-text)] dark:border-[#60A5FA] dark:text-white'
                              : 'border-[var(--line-strong)] text-[var(--ink)] dark:border-white/55 dark:text-white'
                          }`}
                        >
                          {isSelected ? (
                            <ChevronUp className="h-4 w-4 stroke-[2.75]" />
                          ) : (
                            <ChevronDown className="h-4 w-4 stroke-[2.75]" />
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="mt-1.5 w-full min-w-0 md:mt-2">
                      <p className="line-clamp-2 font-display text-base font-semibold leading-snug text-[var(--ink)] md:line-clamp-none md:text-sm xl:text-[15px]">
                        {project.title}
                      </p>
                      {!isSelected && (
                        <p className="mt-1 line-clamp-1 text-[13px] font-normal text-[var(--ink-secondary)] dark:text-zinc-300 md:hidden">
                          {project.subtitle}
                        </p>
                      )}
                    </div>

                    {isDesktopSelected &&
                      isLaptop &&
                      isAutoPlay &&
                      isInView &&
                      projects.length > 1 && (
                        <span
                          key={`${project.id}-${cycleKey}`}
                          aria-hidden="true"
                          className="animate-stage-progress pointer-events-none absolute inset-x-0 bottom-0 hidden h-[2px] bg-[var(--accent)] lg:block dark:bg-[#3B82F6]"
                        />
                      )}
                  </button>

                  {/* Phone-only minimalist expanded card body (no nested boxes, no horizontal scroll) */}
                  {isSelected && (
                    <div className="animate-panel-fade space-y-3 overflow-hidden rounded-b-xl border border-t-0 border-[var(--accent)] dark:border-[#3B82F6] bg-[var(--surface-subtle)] p-4 md:hidden">
                      {/* Outcome: no box/border, thin accent line on left, clamped to 3 lines */}
                      <div className="flex items-start gap-2 border-l-2 border-[var(--accent)] dark:border-[#3B82F6] pl-3">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                        />
                        <p className="line-clamp-3 text-[14px] leading-relaxed text-[var(--ink)] dark:text-zinc-100">
                          {project.outcome}
                        </p>
                      </div>

                      {/* Tech tags: wrap cleanly without ever cutting off mid-chip */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-[var(--canvas)] px-2.5 py-1 font-mono text-[11px] font-medium leading-none text-[var(--ink-secondary)] dark:text-zinc-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* System Flow: compact vertical numbered list with thin connecting line */}
                      <div className="pt-1">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                          System flow
                        </p>
                        <ol className="mt-2 space-y-2">
                          {project.architectureSteps.map((step, stepIndex) => {
                            const isLastStep =
                              stepIndex === project.architectureSteps.length - 1;
                            return (
                              <li
                                key={step}
                                className="relative flex items-start gap-2.5 text-[13.5px] leading-snug text-[var(--ink)] dark:text-zinc-100"
                              >
                                {!isLastStep && (
                                  <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute top-5 bottom-[-8px] left-[9.5px] w-px bg-[var(--line-strong)]"
                                  />
                                )}
                                <span className="relative z-10 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--canvas)] font-mono text-[10px] font-semibold tabular-nums text-[var(--accent-text)]">
                                  0{stepIndex + 1}
                                </span>
                                <span className="min-w-0 pt-0.5 line-clamp-2">{step}</span>
                              </li>
                            );
                          })}
                        </ol>
                      </div>

                      {/* Single full-width primary call to action (48px min height) */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenModal(project);
                        }}
                        className="btn-primary mt-1 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-white"
                      >
                        <span>View full case study</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Full Detailed View Panel — iPad & Laptop only; hidden on phone where accordion expands in place */}
          <div
            ref={detailPanelRef}
            key={activeProject.id}
            style={{ scrollMarginTop: 'calc(var(--header-height) + 8px)' }}
            className="animate-panel-fade mt-4 hidden grid-cols-1 gap-5 border-t border-[var(--line)] pt-4 md:grid lg:grid-cols-12 lg:gap-7 2xl:mt-5 2xl:pt-5"
          >
            {/* Left: Full project title, subtitle, problem/implementation, outcome & stack */}
            <div className="flex flex-col justify-between gap-3.5 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs font-medium tabular-nums text-[var(--accent-text)]">
                    Project 0{activeIndex + 1} · {activeProject.category} · {activeProject.year}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenModal(activeProject)}
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--line-strong)] bg-[var(--canvas)] px-2.5 py-1 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                  >
                    Full Case Study
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                </div>

                <h4 className="mt-1.5 font-display text-lg font-semibold leading-snug tracking-tight text-[var(--ink)] xl:text-xl">
                  {activeProject.title}
                </h4>
                <p className="mt-0.5 text-[13px] font-medium text-[var(--accent-text)] xl:text-sm">
                  {activeProject.subtitle}
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] dark:text-zinc-200 xl:text-[15px]">
                  {activeProject.solution}
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5 rounded-lg border border-[var(--line)] bg-[var(--canvas)] px-3.5 py-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                  <p className="text-xs leading-relaxed text-[var(--ink)] dark:text-zinc-100 xl:text-[13.5px]">
                    <span className="font-semibold text-[var(--accent-text)]">Outcome: </span>
                    {activeProject.outcome}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--line-strong)] bg-[var(--canvas)] px-3 py-1 font-mono text-xs font-medium text-[var(--ink)] dark:text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Interactive System Flow Stages + Key Engineering Decisions */}
            <div className="flex flex-col justify-between gap-3.5 lg:col-span-6 lg:border-l lg:border-[var(--line)] lg:pl-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                    <Layers className="h-3.5 w-3.5 shrink-0" />
                    System Flow
                  </p>
                  <span className="text-xs text-[var(--ink-muted)] dark:text-zinc-400">
                    Click any stage to inspect
                  </span>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeProject.architectureSteps.map((step, stepIndex) => {
                    const isStageActive = stepIndex === safeStageIndex;
                    return (
                      <button
                        key={step}
                        type="button"
                        onClick={() => handleSelectStage(stepIndex)}
                        aria-pressed={isStageActive}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition-all duration-200 xl:text-[13px] ${
                          isStageActive
                            ? 'border-[var(--accent)] dark:border-[#3B82F6] bg-[var(--accent-soft)] text-[var(--ink)] shadow-[0_0_16px_-6px_var(--accent-glow)]'
                            : 'border-[var(--line)] bg-[var(--canvas)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink)] dark:text-zinc-200'
                        }`}
                      >
                        <span className="font-mono text-[11px] font-semibold tabular-nums text-[var(--accent-text)]">
                          0{stepIndex + 1}
                        </span>
                        <span>{step}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[var(--line)] pt-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                  Context &amp; Key Decisions
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)] dark:text-zinc-300 xl:text-[13.5px]">
                  {activeProject.problem}
                </p>
                <ul className="mt-2.5 space-y-2">
                  {activeProject.decisions.map((decision, idx) => (
                    <li
                      key={decision}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink)] dark:text-zinc-100 xl:text-[13.5px]"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-[11px] font-semibold tabular-nums text-[var(--accent-text)]">
                        0{idx + 1}
                      </span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
