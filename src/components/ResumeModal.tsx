import React, { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface ResumeModalProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, data, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="resume-print-root fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm md:p-6"
      onClick={onClose}
    >
      <div
        className="resume-print-card animate-modal-enter relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="no-print sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[var(--line)] bg-[var(--surface)]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-base font-semibold text-[var(--ink)]"
            >
              {data.profile.name} — Resume Summary
            </h2>
            <p className="text-xs text-[var(--ink-muted)]">
              Printable engineering overview &amp; career highlights
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-secondary inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-medium whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume summary"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] transition-colors shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="resume-print-body space-y-7 p-6 md:p-8 text-sm">
          <div className="border-b border-[var(--line)] pb-5">
            <h3 className="font-display text-2xl font-bold text-[var(--ink)]">
              {data.profile.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--accent-text)]">
              {data.profile.roleLine}
            </p>
            <p className="mt-2 text-xs text-[var(--ink-muted)]">
              {data.profile.location} · {data.profile.email}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[var(--ink-muted)]">Summary</h4>
            <p className="mt-2 leading-relaxed text-[var(--ink-secondary)]">
              {data.profile.aboutParagraphs.join(' ')}
            </p>
          </div>

          <div className="border-t border-[var(--line)] pt-5">
            <h4 className="text-xs font-semibold text-[var(--ink-muted)]">Experience</h4>
            <div className="mt-4 space-y-5">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-sm font-semibold text-[var(--ink)]">
                      {exp.role} — {exp.company}
                    </p>
                    <p className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                      {exp.period}
                    </p>
                  </div>
                  <ul className="mt-2 space-y-1.5">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="relative pl-4 text-xs leading-relaxed text-[var(--ink-secondary)] before:content-[''] before:absolute before:left-0 before:top-2 before:h-1 before:w-1 before:rounded-full before:bg-[var(--accent-text)]"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--line)] pt-5">
            <h4 className="text-xs font-semibold text-[var(--ink-muted)]">Education</h4>
            <div className="mt-3 space-y-2.5">
              {data.education.map((edu) => (
                <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-medium text-[var(--ink)]">{edu.degree}</p>
                    <p className="text-xs text-[var(--ink-secondary)]">{edu.institution}</p>
                  </div>
                  <p className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                    {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--line)] pt-5">
            <h4 className="text-xs font-semibold text-[var(--ink-muted)]">Skills</h4>
            <div className="mt-3 space-y-1.5 text-xs text-[var(--ink-secondary)]">
              {data.skills.map((group) => (
                <p key={group.id}>
                  <span className="font-medium text-[var(--ink)]">{group.title}:</span>{' '}
                  {group.items.join(', ')}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
