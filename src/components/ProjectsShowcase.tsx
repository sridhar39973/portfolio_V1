import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Layers, Pause, Play } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../types/portfolio';

const AUTO_ADVANCE_MS = 5000;

interface ProjectsShowcaseProps {
  projects: ProjectItem[];
  allProjectsCount: number;
  activeFilter: ProjectCategory;
  onResetFilter: () => void;
  onOpenModal: (project: ProjectItem) => void;
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({
  projects,
  allProjectsCount,
  activeFilter,
  onResetFilter,
  onOpenModal,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wasIntersectingRef = useRef(false);
  const firstProjectIdRef = useRef(projects[0]?.id ?? '');
  firstProjectIdRef.current = projects[0]?.id ?? '';

  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? '');
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [visitTick, setVisitTick] = useState(0);

  // Sync selected project whenever filter changes so there is always a valid active project
  useEffect(() => {
    if (projects.length === 0) return;
    if (!projects.some((project) => project.id === selectedId)) {
      setSelectedId(projects[0].id);
      setActiveStageIndex(0);
    }
  }, [projects, selectedId]);

  // Observe stable outer container (never remounted via key) so initial entry & every revisit
  // reliably reset and restart auto-play + entrance transition.
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !wasIntersectingRef.current) {
            wasIntersectingRef.current = true;
            setIsVisible(true);
            setIsAutoPlay(true);
            if (firstProjectIdRef.current) {
              setSelectedId(firstProjectIdRef.current);
            }
            setActiveStageIndex(0);
            setVisitTick((prev) => prev + 1);
          } else if (!entry.isIntersecting && wasIntersectingRef.current) {
            wasIntersectingRef.current = false;
            setIsVisible(false);
            setIsAutoPlay(true);
            if (firstProjectIdRef.current) {
              setSelectedId(firstProjectIdRef.current);
            }
            setActiveStageIndex(0);
          }
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const activeProject =
    projects.find((project) => project.id === selectedId) ?? projects[0] ?? null;
  const activeStepCount = activeProject?.architectureSteps.length ?? 0;

  // Auto-advance smoothly every 5s across projects (or across flow stages if 1 project matches filter)
  useEffect(() => {
    if (!isVisible || !isAutoPlay || projects.length === 0) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      if (projects.length > 1) {
        setSelectedId((prevId) => {
          const currentIndex = projects.findIndex((p) => p.id === prevId);
          const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % projects.length;
          return projects[nextIndex].id;
        });
        setActiveStageIndex(0);
      } else if (activeStepCount > 1) {
        setActiveStageIndex((prevStage) => (prevStage + 1) % activeStepCount);
      }
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isVisible, isAutoPlay, projects, activeStepCount]);

  const handleSelectProject = (projectId: string) => {
    setIsAutoPlay(false);
    setSelectedId(projectId);
    setActiveStageIndex(0);
  };

  const handleSelectStage = (stageIndex: number) => {
    setIsAutoPlay(false);
    setActiveStageIndex(stageIndex);
  };

  const handleToggleAutoPlay = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setIsAutoPlay((prev) => !prev);
  };

  const handleCardClick = () => {
    setIsAutoPlay(false);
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
      onClick={handleCardClick}
      className="cursor-pointer rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5 lg:p-4 2xl:p-6"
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
        <div key={`${activeFilter}-${visitTick}`} className="animate-panel-fade">
          {/* Showcase Card Header */}
          <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="font-display text-base font-semibold tracking-tight text-[var(--ink)] md:text-lg">
                Interactive Project Breakdown
              </h3>
              <span className="font-mono text-xs font-medium text-[var(--accent-text)]">
                Showing {projects.length} of {allProjectsCount} · Full details without truncation
              </span>
            </div>

            <button
              type="button"
              onClick={handleToggleAutoPlay}
              aria-pressed={isAutoPlay}
              className={`inline-flex min-h-11 items-center gap-2 self-start rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[var(--accent-text)] focus-visible:outline-offset-2 sm:min-h-0 sm:self-auto ${
                isAutoPlay
                  ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                  : 'border-[var(--line-strong)] bg-[var(--canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              {isAutoPlay ? (
                <Pause className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <Play className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>Auto-play</span>
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  isAutoPlay
                    ? 'bg-[var(--accent)] dark:bg-[#3B82F6] shadow-[0_0_8px_var(--accent-glow)] dark:shadow-[0_0_8px_#3B82F6]'
                    : 'bg-[var(--ink-muted)]'
                }`}
              />
            </button>
          </div>

          {/* Project Selector Cards Row */}
          <div
            className={`mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 ${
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
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleSelectProject(project.id)}
                  aria-pressed={isSelected}
                  className={`group relative flex min-h-[82px] flex-col justify-between overflow-hidden rounded-xl border p-3.5 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[var(--accent-text)] focus-visible:outline-offset-2 2xl:min-h-[92px] 2xl:p-4 ${
                    isSelected
                      ? 'border-[var(--accent)] dark:border-[#3B82F6] bg-[var(--surface-subtle)] shadow-[0_0_24px_-8px_var(--accent-glow)] -translate-y-0.5'
                      : 'border-[var(--line)] bg-[var(--canvas)] hover:border-[var(--line-strong)]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-medium tabular-nums ${
                        isSelected
                          ? 'text-[var(--accent-text)]'
                          : 'text-[var(--ink-muted)] dark:text-zinc-400'
                      }`}
                    >
                      0{index + 1} · {project.year}
                    </span>
                    <span className="text-[11px] font-medium text-[var(--ink-muted)] dark:text-zinc-400">
                      {project.category}
                    </span>
                  </div>

                  <p className="mt-2 font-display text-sm font-semibold leading-snug text-[var(--ink)] xl:text-[15px]">
                    {project.title}
                  </p>

                  {/* Progress bar along bottom edge when Auto-play is active */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-transparent"
                  >
                    {isSelected && (
                      <div
                        key={`${activeProject.id}-${isAutoPlay ? 'play' : 'paused'}-${safeStageIndex}`}
                        className={`h-full w-full bg-[var(--accent)] dark:bg-[#3B82F6] ${
                          isAutoPlay && isVisible ? 'animate-stage-progress' : 'origin-left scale-x-0'
                        }`}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Full Detailed View Panel — zero text clipping, utilizes full container */}
          <div
            key={activeProject.id}
            className="animate-panel-fade mt-4 grid grid-cols-1 gap-5 border-t border-[var(--line)] pt-4 lg:grid-cols-12 lg:gap-7 2xl:mt-5 2xl:pt-5"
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
                    onClick={() => {
                      setIsAutoPlay(false);
                      onOpenModal(activeProject);
                    }}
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
                    Click any stage to pause &amp; inspect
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
