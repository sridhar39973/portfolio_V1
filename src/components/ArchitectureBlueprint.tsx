import React, { useEffect, useRef, useState } from 'react';
import { Cpu, Database, Pause, Play, Send, ShieldCheck } from 'lucide-react';
import { ARCHITECTURE_NODES } from '../data/defaultPortfolio';
import { ArchitectureNode } from '../types/portfolio';

const AUTO_ADVANCE_MS = 5000;

const STAGE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  source: Database,
  ingest: Cpu,
  store: ShieldCheck,
  deliver: Send,
};

export const ArchitectureBlueprint: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>(ARCHITECTURE_NODES[0].id);
  const [isVisible, setIsVisible] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const selectedNode: ArchitectureNode =
    ARCHITECTURE_NODES.find((node) => node.id === selectedId) ?? ARCHITECTURE_NODES[0];
  const activeIndex = Math.max(
    0,
    ARCHITECTURE_NODES.findIndex((node) => node.id === selectedNode.id)
  );
  const tags = selectedNode.scopeTag
    .split('·')
    .map((tag) => tag.trim())
    .filter(Boolean);

  // Start/restart auto-advance whenever the user enters the About section; reset on leave.
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            setIsAutoPlay(true);
          } else {
            setIsVisible(false);
            setIsAutoPlay(true);
            setSelectedId(ARCHITECTURE_NODES[0].id);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !isAutoPlay) return;
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setSelectedId((prevId) => {
        const currentIndex = ARCHITECTURE_NODES.findIndex((node) => node.id === prevId);
        const nextIndex = (currentIndex + 1) % ARCHITECTURE_NODES.length;
        return ARCHITECTURE_NODES[nextIndex].id;
      });
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isVisible, isAutoPlay]);

  const handleSelectStage = (id: string) => {
    setIsAutoPlay(false);
    setSelectedId(id);
  };

  const handleToggleAutoPlay = () => {
    setIsAutoPlay((prev) => !prev);
  };

  return (
    <div
      ref={containerRef}
      className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5 lg:mt-4 lg:p-5 2xl:mt-6 2xl:p-6"
    >
      {/* Card Header */}
      <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-3.5 sm:flex-row sm:items-center sm:justify-between lg:pb-3.5 2xl:pb-4">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
          <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--ink)] md:text-xl">
            End-to-end serverless scheduling flow
          </h3>
          <span className="font-mono text-xs font-medium text-[var(--accent-text)]">
            Serverless Pipeline Architecture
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

      {/* Interactive 4-stage connected flow row */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-4 lg:flex lg:items-stretch lg:gap-0 2xl:mt-5">
        {ARCHITECTURE_NODES.map((node, index) => {
          const isSelected = node.id === selectedNode.id;
          const Icon = STAGE_ICONS[node.id] ?? Database;
          const isActiveConnector = index === activeIndex;

          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => handleSelectStage(node.id)}
                aria-pressed={isSelected}
                className={`group relative flex min-h-[92px] flex-1 flex-col justify-between overflow-hidden rounded-xl border p-3.5 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[var(--accent-text)] focus-visible:outline-offset-2 2xl:min-h-[108px] 2xl:p-4 ${
                  isSelected
                    ? 'border-[var(--accent)] dark:border-[#3B82F6] bg-[var(--surface-subtle)] shadow-[0_0_24px_-8px_var(--accent-glow)] -translate-y-0.5'
                    : 'border-[var(--line)] bg-[var(--canvas)] hover:border-[var(--line-strong)]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-medium tabular-nums transition-colors duration-200 ${
                      isSelected ? 'text-[var(--accent-text)]' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {node.step} · {node.layer}
                  </span>
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border transition-colors duration-200 ${
                      isSelected
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft-strong)] text-[var(--accent-text)]'
                        : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] group-hover:text-[var(--ink)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="mt-2.5">
                  <p className="font-display text-sm font-semibold leading-snug text-[var(--ink)] xl:text-[15px] 2xl:text-base">
                    {node.title}
                  </p>
                  <p className="mt-1 truncate text-xs font-medium text-[var(--ink-secondary)] dark:text-zinc-300 xl:text-[12.5px] 2xl:text-[13px]">
                    {node.scopeTag}
                  </p>
                </div>

                {/* Progress bar along bottom edge of active stage */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-transparent"
                >
                  {isSelected && (
                    <div
                      key={`${selectedNode.id}-${isAutoPlay ? 'play' : 'paused'}`}
                      className={`h-full w-full bg-[var(--accent)] dark:bg-[#3B82F6] ${
                        isAutoPlay && isVisible ? 'animate-stage-progress' : ''
                      }`}
                    />
                  )}
                </div>
              </button>

              {/* Thin connector line + traveling accent dot between stages on desktop */}
              {index < ARCHITECTURE_NODES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex w-5 xl:w-7 shrink-0 items-center justify-center"
                >
                  <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[var(--line-strong)]">
                    <span
                      className={`absolute top-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300 ${
                        isActiveConnector
                          ? 'h-2 w-2 bg-[var(--accent)] dark:bg-[#3B82F6] shadow-[0_0_10px_var(--accent-glow)] dark:shadow-[0_0_10px_#3B82F6] animate-flow-dot opacity-100'
                          : 'h-1.5 w-1.5 bg-[var(--accent-text)]/55 animate-flow-dot opacity-45'
                      }`}
                    />
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Two-Column Detail Panel */}
      <div
        key={selectedNode.id}
        className="animate-panel-fade mt-4 grid grid-cols-1 gap-5 border-t border-[var(--line)] pt-4 lg:mt-4 lg:grid-cols-12 lg:gap-7 lg:pt-4 2xl:mt-5 2xl:gap-8 2xl:pt-5"
      >
        {/* Left: Stage title, description, tech tags */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div>
            <p className="font-mono text-xs font-medium tabular-nums text-[var(--accent-text)]">
              Stage {selectedNode.step} · {selectedNode.layer}
            </p>
            <h4 className="mt-1 font-display text-lg font-semibold tracking-tight text-[var(--ink)] xl:text-xl">
              {selectedNode.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] dark:text-zinc-200 xl:text-[15px]">
              {selectedNode.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--line-strong)] bg-[var(--canvas)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--ink)] dark:text-zinc-200 xl:text-[13px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Three numbered implementation notes */}
        <div className="flex flex-col justify-center lg:col-span-7 lg:border-l lg:border-[var(--line)] lg:pl-7 2xl:pl-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            Implementation Notes
          </p>
          <ul className="mt-3 space-y-3 2xl:mt-3.5 2xl:space-y-3.5">
            {selectedNode.patterns.map((item, idx) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink)] dark:text-zinc-100 xl:text-[15.5px]"
              >
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-[11px] font-semibold tabular-nums text-[var(--accent-text)]">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
