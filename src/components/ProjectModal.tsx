import React, { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm md:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[var(--line)] bg-[var(--surface)]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums shrink-0">{project.year}</span>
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

        <div className="space-y-8 p-6 md:p-8">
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
            <p>{project.stack.join(' · ')}</p>
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
