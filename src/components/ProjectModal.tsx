import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  projects?: ProjectItem[];
  onSelectProject?: (project: ProjectItem) => void;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  projects = [],
  onSelectProject,
  onClose,
}) => {
  const sheetRef = useRef<HTMLDivElement>(null);
  const dragStartYRef = useRef<number | null>(null);
  const dragDeltaYRef = useRef<number>(0);

  const currentIndex = project ? projects.findIndex((item) => item.id === project.id) : -1;
  const hasNav = Boolean(onSelectProject && projects.length > 1 && currentIndex !== -1);
  const prevProject = hasNav
    ? projects[(currentIndex - 1 + projects.length) % projects.length]
    : null;
  const nextProject = hasNav ? projects[(currentIndex + 1) % projects.length] : null;
  const counterLabel = hasNav
    ? `${String(currentIndex + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`
    : null;

  const handleGoPrev = () => {
    if (prevProject && onSelectProject) onSelectProject(prevProject);
  };

  const handleGoNext = () => {
    if (nextProject && onSelectProject) onSelectProject(nextProject);
  };

  useEffect(() => {
    if (!project) return;
    if (sheetRef.current) {
      sheetRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && prevProject && onSelectProject) {
        event.preventDefault();
        onSelectProject(prevProject);
      } else if (event.key === 'ArrowRight' && nextProject && onSelectProject) {
        event.preventDefault();
        onSelectProject(nextProject);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, prevProject, nextProject, onSelectProject, onClose]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (window.innerWidth >= 768) return;
    const sheetEl = sheetRef.current;
    if (!sheetEl || sheetEl.scrollTop > 2) {
      dragStartYRef.current = null;
      return;
    }
    dragStartYRef.current = event.touches[0].clientY;
    dragDeltaYRef.current = 0;
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (window.innerWidth >= 768 || dragStartYRef.current === null) return;
    const sheetEl = sheetRef.current;
    if (!sheetEl) return;
    const deltaY = event.touches[0].clientY - dragStartYRef.current;
    if (deltaY > 0 && sheetEl.scrollTop <= 0) {
      dragDeltaYRef.current = deltaY;
      sheetEl.style.transition = 'none';
      sheetEl.style.transform = `translateY(${deltaY}px)`;
    } else if (dragDeltaYRef.current > 0) {
      dragDeltaYRef.current = 0;
      sheetEl.style.transform = 'translateY(0)';
    }
  };

  const handleTouchEnd = () => {
    if (window.innerWidth >= 768 || dragStartYRef.current === null) return;
    const sheetEl = sheetRef.current;
    const deltaY = dragDeltaYRef.current;
    dragStartYRef.current = null;
    dragDeltaYRef.current = 0;
    if (!sheetEl) return;

    if (deltaY > 90) {
      sheetEl.style.transition = 'transform 180ms ease-out';
      sheetEl.style.transform = 'translateY(100%)';
      window.setTimeout(onClose, 160);
    } else if (deltaY > 0) {
      sheetEl.style.transition = 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)';
      sheetEl.style.transform = 'translateY(0)';
      window.setTimeout(() => {
        if (sheetRef.current) {
          sheetRef.current.style.transition = '';
          sheetRef.current.style.transform = '';
        }
      }, 210);
    }
  };

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-stretch justify-stretch bg-black/65 p-0 backdrop-blur-sm md:items-center md:justify-center md:p-6"
      onClick={onClose}
    >
      <div
        ref={sheetRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="project-modal-sheet relative h-[100dvh] w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-[var(--surface)] text-[var(--ink)] md:h-auto md:max-h-[90vh] md:max-w-3xl md:rounded-xl md:border md:border-[var(--line)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Phone sticky top bar (<768px) */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface)]/95 px-3 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 backdrop-blur-md md:hidden">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back to projects"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2 font-display text-sm font-semibold tracking-tight text-[var(--ink)]">
            <span>Case study</span>
            {counterLabel && (
              <span className="font-mono text-[11px] font-medium tabular-nums text-[var(--ink-muted)]">
                {counterLabel}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Desktop & iPad sticky header (>=768px) */}
        <div className="sticky top-0 z-20 hidden items-center justify-between gap-4 border-b border-[var(--line)] bg-[var(--surface)]/95 px-6 py-4 backdrop-blur-md md:flex">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums shrink-0">{project.year}</span>
            {counterLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-[var(--accent-text)] shrink-0">
                  {counterLabel}
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] transition-colors shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Phone full-screen case study body (<768px) */}
        <div
          key={`mobile-${project.id}`}
          className="animate-panel-fade space-y-6 px-5 pt-5 pb-6 md:hidden"
        >
          {/* 1. Title + year + category */}
          <div className="max-w-[70ch]">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              {project.category} · <span className="tabular-nums">{project.year}</span>
            </p>
            <h2
              id="project-modal-title-mobile"
              className="mt-1.5 font-display text-2xl font-bold leading-tight tracking-tight text-[var(--ink)]"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-base leading-[1.6] text-[var(--ink-secondary)]">
              {project.subtitle}
            </p>
          </div>

          {/* 2. Outcome (highlighted) */}
          <div className="max-w-[70ch] border-l-2 border-[var(--accent)] dark:border-[#3B82F6] bg-[var(--accent-soft)] py-3 pr-4 pl-3.5 rounded-r-lg">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              Outcome
            </p>
            <div className="mt-1.5 flex items-start gap-2">
              <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
              <p className="text-base leading-[1.6] font-medium text-[var(--ink)]">
                {project.outcome}
              </p>
            </div>
          </div>

          {/* 3. Context */}
          <div className="max-w-[70ch] border-t border-[var(--line)] pt-5">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Context
            </h3>
            <p className="mt-2 text-base leading-[1.6] text-[var(--ink-secondary)]">
              {project.problem}
            </p>
          </div>

          {/* 4. What I built + numbered key decisions */}
          <div className="max-w-[70ch] border-t border-[var(--line)] pt-5">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              What I built
            </h3>
            <p className="mt-2 text-base leading-[1.6] text-[var(--ink-secondary)]">
              {project.solution}
            </p>
            <ol className="mt-4 space-y-3">
              {project.decisions.map((decision, idx) => (
                <li
                  key={decision}
                  className="flex items-start gap-3 text-base leading-[1.6] text-[var(--ink)]"
                >
                  <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] font-mono text-[11px] font-semibold tabular-nums text-[var(--accent-text)]">
                    0{idx + 1}
                  </span>
                  <span className="min-w-0">{decision}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* 5. System flow (vertical steps, same style as phone card) */}
          <div className="max-w-[70ch] border-t border-[var(--line)] pt-5">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              System flow
            </h3>
            <ol className="mt-3 space-y-2.5">
              {project.architectureSteps.map((step, idx) => {
                const isLastStep = idx === project.architectureSteps.length - 1;
                return (
                  <li
                    key={step}
                    className="relative flex items-start gap-3 text-base leading-snug text-[var(--ink)]"
                  >
                    {!isLastStep && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-5 bottom-[-10px] left-[9.5px] w-px bg-[var(--line-strong)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--surface-subtle)] font-mono text-[10.5px] font-semibold tabular-nums text-[var(--accent-text)]">
                      0{idx + 1}
                    </span>
                    <span className="min-w-0 pt-0.5">{step}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* 6. Tech used (chips) */}
          <div className="border-t border-[var(--line)] pt-5">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Tech used
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[var(--surface-subtle)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--ink)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Phone sticky prev/next footer (<768px) */}
        {hasNav && (
          <div className="sticky bottom-0 z-20 flex items-center justify-between gap-3 border-t border-[var(--line)] bg-[var(--surface)]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
            <button
              type="button"
              onClick={handleGoPrev}
              className="btn-secondary inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg px-3 text-sm font-medium whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={handleGoNext}
              className="btn-secondary inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg px-3 text-sm font-medium whitespace-nowrap"
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          </div>
        )}

        {/* Desktop & iPad body (>=768px) */}
        <div
          key={`desktop-${project.id}`}
          className="animate-panel-fade hidden space-y-8 p-6 md:block md:p-8"
        >
          <div>
            <h2
              id="project-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] md:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-base text-[var(--ink-secondary)]">{project.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-[var(--line)] pt-6 md:grid-cols-2">
            <div>
              <h3 className="text-xs font-medium text-[var(--ink-muted)]">Context</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.problem}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-medium text-[var(--ink-muted)]">Implementation</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="border-t border-[var(--line)] pt-6">
            <h3 className="text-xs font-medium text-[var(--ink-muted)]">System Flow</h3>
            <div className="mt-4 flex flex-wrap items-center gap-y-3 gap-x-2">
              {project.architectureSteps.map((step, index) => (
                <React.Fragment key={step}>
                  <span className="text-sm font-medium text-[var(--ink)]">
                    <span className="mr-1.5 font-mono text-xs tabular-nums text-[var(--accent-text)]">
                      0{index + 1}
                    </span>
                    {step}
                  </span>
                  {index < project.architectureSteps.length - 1 && (
                    <ArrowRight className="mx-1 h-3.5 w-3.5 text-[var(--ink-muted)] shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--line)] pt-6">
            <h3 className="text-xs font-medium text-[var(--ink-muted)]">Key Decisions</h3>
            <ul className="mt-3 space-y-2.5">
              {project.decisions.map((decision) => (
                <li
                  key={decision}
                  className="relative pl-4 text-sm leading-relaxed text-[var(--ink-secondary)] before:content-[''] before:absolute before:left-0 before:top-2.5 before:h-1 before:w-1 before:rounded-full before:bg-[var(--accent-text)]"
                >
                  {decision}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[var(--line)] bg-[var(--canvas)] p-5">
            <p className="text-xs font-medium text-[var(--accent-text)]">Outcome</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">{project.outcome}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5 text-xs text-[var(--ink-muted)]">
            <p className="min-w-0">{project.stack.join(' · ')}</p>
            <div className="flex items-center gap-2 shrink-0">
              {hasNav && (
                <>
                  <button
                    type="button"
                    onClick={handleGoPrev}
                    aria-label={prevProject ? `Previous project: ${prevProject.title}` : 'Previous project'}
                    className="btn-secondary inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-medium whitespace-nowrap"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleGoNext}
                    aria-label={nextProject ? `Next project: ${nextProject.title}` : 'Next project'}
                    className="btn-secondary inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-medium whitespace-nowrap"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary h-9 rounded-lg px-4 text-xs font-medium whitespace-nowrap shrink-0"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
