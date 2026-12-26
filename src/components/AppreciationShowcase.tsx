import React, { useEffect, useRef, useState } from 'react';
import { Award, ChevronDown, ChevronUp } from 'lucide-react';
import { AppreciationItem } from '../types/portfolio';

const RECOGNITION_TAGS = [
  '75% reporting continuity · 1-week ramp',
  'Daily & weekend inventory uploads · 2+ months',
  '700+ line custom retention script',
];

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

interface AppreciationShowcaseProps {
  items: AppreciationItem[];
}

export const AppreciationShowcase: React.FC<AppreciationShowcaseProps> = ({ items }) => {
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const pendingScrollIdRef = useRef<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(items[0]?.id ?? null);

  // Keep selectedId valid if items change
  useEffect(() => {
    if (items.length === 0) return;
    if (selectedId !== null && !items.some((item) => item.id === selectedId)) {
      setSelectedId(items[0].id);
    }
  }, [items, selectedId]);

  const scrollCardIntoView = (id: string) => {
    if (typeof window === 'undefined' || window.innerWidth >= 768) return;
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
    window.setTimeout(() => {
      const cardEl = cardRefs.current[id];
      if (!cardEl) return;
      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 56;
      const visibleTop = headerHeight + 8;
      const visibleBottom = window.innerHeight - 12;
      const availableHeight = visibleBottom - visibleTop;
      const rect = cardEl.getBoundingClientRect();

      if (rect.top >= visibleTop && rect.bottom <= visibleBottom) {
        return;
      }

      let targetTop: number;
      if (rect.height <= availableHeight && rect.top >= visibleTop) {
        targetTop = window.scrollY + (rect.bottom - visibleBottom);
      } else {
        targetTop = window.scrollY + rect.top - visibleTop;
      }

      window.scrollTo({ top: Math.max(0, targetTop), behavior });
    }, 80);
  };

  useEffect(() => {
    const id = pendingScrollIdRef.current;
    if (!id || selectedId !== id) return;
    pendingScrollIdRef.current = null;
    scrollCardIntoView(id);
  }, [selectedId]);

  const handleSelectItem = (id: string) => {
    if (selectedId === id) {
      const currentIndex = items.findIndex((item) => item.id === id);
      if (currentIndex !== -1 && currentIndex < items.length - 1) {
        const nextId = items[currentIndex + 1].id;
        pendingScrollIdRef.current = nextId;
        setSelectedId(nextId);
      } else {
        pendingScrollIdRef.current = null;
        setSelectedId(null);
      }
    } else {
      pendingScrollIdRef.current = id;
      setSelectedId(id);
    }
  };

  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-4 md:hidden">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
        {/* Header */}
        <div className="flex items-baseline justify-between gap-3 border-b border-[var(--line)] pb-3">
          <h3 className="font-display text-base font-semibold tracking-tight text-[var(--ink)]">
            Recognition highlights
          </h3>
          <span className="shrink-0 font-mono text-[11px] font-medium text-[var(--accent-text)]">
            {items.length} endorsements
          </span>
        </div>

        {/* Stacked accordion cards */}
        <div className="mt-3.5 flex flex-col gap-3">
          {items.map((item, index) => {
            const isSelected = item.id === selectedId;
            const tag = RECOGNITION_TAGS[index];

            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[item.id] = el;
                }}
                className="flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => handleSelectItem(item.id)}
                  aria-pressed={isSelected}
                  aria-expanded={isSelected}
                  className={`group relative flex min-h-[70px] flex-col justify-between overflow-hidden border p-3.5 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-[var(--accent-text)] focus-visible:outline-offset-2 ${
                    isSelected
                      ? 'rounded-t-xl border-b-0 border-[var(--accent)] dark:border-[#3B82F6] bg-[var(--surface-subtle)]'
                      : 'rounded-xl border-[var(--line)] bg-[var(--canvas)] hover:border-[var(--line-strong)]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`truncate font-mono text-[11.5px] font-medium tabular-nums transition-colors duration-200 ${
                        isSelected ? 'text-[var(--accent-text)]' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      0{index + 1} · {item.context}
                    </span>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border transition-colors duration-200 ${
                          isSelected
                            ? 'border-[var(--accent-border)] bg-[var(--accent-soft-strong)] text-[var(--accent-text)]'
                            : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] group-hover:text-[var(--ink)]'
                        }`}
                      >
                        <Award className="h-3.5 w-3.5" />
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-[1.5px] bg-transparent ${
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

                  <p className="mt-2 font-display text-base font-semibold leading-snug text-[var(--ink)]">
                    {item.title}
                  </p>
                </button>

                {isSelected && (
                  <div className="animate-panel-fade space-y-3 rounded-b-xl border border-t-0 border-[var(--accent)] dark:border-[#3B82F6] bg-[var(--surface-subtle)] p-4">
                    <p className="text-[15px] leading-relaxed text-[var(--ink-secondary)] dark:text-zinc-200">
                      “{item.quote}”
                    </p>

                    <div className="border-t border-[var(--line)] pt-3">
                      <p className="text-sm font-semibold text-[var(--ink)]">
                        {item.recognizedBy}
                      </p>
                      {tag && (
                        <p className="mt-1 font-mono text-xs text-[var(--accent-text)]">
                          {tag}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* When all cards are collapsed, fill the lower space cleanly with the existing summary metrics */}
      {selectedId === null && (
        <div className="animate-panel-fade divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
          <div className="px-4 py-3.5">
            <p className="font-mono text-lg font-semibold tabular-nums text-[var(--accent-text)]">
              75%
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--ink)]">
              Reporting Continuity in 1 Week
            </p>
            <p className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
              Reverse-engineered undocumented SQL logic after a teammate departure.
            </p>
          </div>
          <div className="px-4 py-3.5">
            <p className="font-mono text-lg font-semibold tabular-nums text-[var(--accent-text)]">
              60+ Days
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--ink)]">
              Daily Feed Validation
            </p>
            <p className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
              Uploaded inventory feeds every day, weekends included, through Google review.
            </p>
          </div>
          <div className="px-4 py-3.5">
            <p className="font-mono text-lg font-semibold tabular-nums text-[var(--accent-text)]">
              700+ Lines
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--ink)]">
              Custom Client Retention Script
            </p>
            <p className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
              Delivered exact-format reporting automation that retained an at-risk client.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
