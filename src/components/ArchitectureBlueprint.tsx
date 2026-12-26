import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Cpu, Database, Pause, Play, Send, ShieldCheck } from 'lucide-react';
import { ARCHITECTURE_NODES } from '../data/defaultPortfolio';
import { ArchitectureNode } from '../types/portfolio';

const AUTO_ADVANCE_MS = 5000;

const STAGE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  source: Database,
  ingest: Cpu,
  store: ShieldCheck,
  deliver: Send,
};

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export const ArchitectureBlueprint: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const detailPanelRef = useRef<HTMLDivElement>(null);
  const pendingScrollIdRef = useRef<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(ARCHITECTURE_NODES[0].id);
  const [isLaptop, setIsLaptop] = useState<boolean>(
    () => typeof window !== 'undefined' && window.innerWidth >= 1024
  );
  const [isInView, setIsInView] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(
    () => !prefersReducedMotion()
  );
  const [cycleKey, setCycleKey] = useState(0);
  const [manualResetCount, setManualResetCount] = useState(0);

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
    if (!isLaptop || !isAutoPlay || !isInView || prefersReducedMotion()) {
      return;
    }

    const timer = window.setInterval(() => {
      if (window.innerWidth < 1024) return;
      setSelectedId((prev) => {
        const idx = prev === null ? 0 : ARCHITECTURE_NODES.findIndex((node) => node.id === prev);
        const nextIdx = idx === -1 ? 0 : (idx + 1) % ARCHITECTURE_NODES.length;
        return ARCHITECTURE_NODES[nextIdx].id;
      });
      setCycleKey((prev) => prev + 1);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isLaptop, isAutoPlay, isInView, manualResetCount]);

  const handleSelectStage = (id: string) => {

    if (typeof window === 'undefined') {
      setSelectedId(id);
      return;
    }

    const width = window.innerWidth;
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';

    if (width < 768) {
      if (selectedId === id) {
        const currentIndex = ARCHITECTURE_NODES.findIndex((node) => node.id === id);
        if (currentIndex !== -1 && currentIndex < ARCHITECTURE_NODES.length - 1) {
          const nextId = ARCHITECTURE_NODES[currentIndex + 1].id;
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
      return;
    }

    setSelectedId(id);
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

  return (
    <div
      ref={containerRef}
      className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5 lg:mt-4 lg:p-5 2xl:mt-6 2xl:p-6"
    >
      {/* Card Header */}
      <div className="flex flex-col gap-0.5 border-b border-[var(--line)] pb-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 lg:pb-3.5 2xl:pb-4">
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
      </div>

      {/* Interactive 4-stage flow: Accordion on phone (<768px), 2x2 grid on iPad, horizontal row on laptop */}
      <div className="mt-4 flex flex-col gap-3 md:grid md:grid-cols-2 lg:mt-4 lg:flex lg:flex-row lg:items-stretch lg:gap-0 2xl:mt-5">
        {ARCHITECTURE_NODES.map((node, index) => {
          const isSelected = node.id === selectedId;
          const isDesktopSelected = node.id === selectedNode.id;
          const Icon = STAGE_ICONS[node.id] ?? Database;
          const isActiveConnector = index === activeIndex;
          const nodeTags = node.scopeTag
            .split('·')
            .map((tag) => tag.trim())
            .filter(Boolean);

          return (
            <React.Fragment key={node.id}>
              <div
                ref={(el) => {
                  cardRefs.current[node.id] = el;
                }}
                className="flex flex-col md:contents"
              >
                <button
                  type="button"
                  onClick={() => handleSelectStage(node.id)}
                  aria-pressed={isSelected}
                  aria-expanded={isSelected}
                  className={`group relative flex min-h-[76px] flex-1 flex-col justify-between overflow-hidden border p-3.5 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-[var(--accent-text)] focus-visible:outline-offset-2 md:min-h-[92px] md:rounded-xl md:hover:-translate-y-0.5 2xl:min-h-[108px] 2xl:p-4 ${
                    isSelected
                      ? 'rounded-t-xl border-b-0 border-[var(--accent)] dark:border-[#3B82F6] bg-[var(--surface-subtle)] md:border-b md:shadow-[0_0_24px_-8px_var(--accent-glow)] md:-translate-y-0.5'
                      : isDesktopSelected
                        ? 'rounded-xl border-[var(--line)] bg-[var(--canvas)] hover:border-[var(--line-strong)] md:border-[var(--accent)] md:dark:border-[#3B82F6] md:bg-[var(--surface-subtle)] md:shadow-[0_0_24px_-8px_var(--accent-glow)] md:-translate-y-0.5'
                        : 'rounded-xl border-[var(--line)] bg-[var(--canvas)] hover:border-[var(--line-strong)]'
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
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border transition-colors duration-200 ${
                          isSelected
                            ? 'border-[var(--accent-border)] bg-[var(--accent-soft-strong)] text-[var(--accent-text)]'
                            : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] group-hover:text-[var(--ink)]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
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

                  <div className="mt-2.5">
                    <p className="font-display text-base font-semibold leading-snug text-[var(--ink)] md:text-sm xl:text-[15px] 2xl:text-base">
                      {node.title}
                    </p>
                    <p className="mt-1 truncate text-xs font-medium text-[var(--ink-secondary)] dark:text-zinc-300 xl:text-[12.5px] 2xl:text-[13px]">
                      {node.scopeTag}
                    </p>
                  </div>

                  {isDesktopSelected && isLaptop && isAutoPlay && isInView && (
                    <span
                      key={`${node.id}-${cycleKey}`}
                      aria-hidden="true"
                      className="animate-stage-progress pointer-events-none absolute inset-x-0 bottom-0 hidden h-[2px] bg-[var(--accent)] lg:block dark:bg-[#3B82F6]"
                    />
                  )}
                </button>

                {/* Phone-only inline accordion detail directly under the active stage */}
                {isSelected && (
                  <div className="animate-panel-fade space-y-4 rounded-b-xl border border-t-0 border-[var(--accent)] dark:border-[#3B82F6] bg-[var(--surface-subtle)] p-4 md:hidden">
                    <p className="text-base leading-relaxed text-[var(--ink-secondary)] dark:text-zinc-200">
                      {node.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {nodeTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--line-strong)] bg-[var(--canvas)] px-3 py-1 font-mono text-xs font-medium text-[var(--ink)] dark:text-zinc-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="border-t border-[var(--line)] pt-3">
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                        Implementation Notes
                      </p>
                      <ul className="mt-2.5 space-y-2.5">
                        {node.patterns.map((item, idx) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-base leading-relaxed text-[var(--ink)] dark:text-zinc-100"
                          >
                            <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-[11px] font-semibold tabular-nums text-[var(--accent-text)]">
                              0{idx + 1}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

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

      {/* Two-Column Detail Panel (iPad & Laptop only; hidden on phone where accordion expands in place) */}
      <div
        ref={detailPanelRef}
        key={selectedNode.id}
        style={{ scrollMarginTop: 'calc(var(--header-height) + 8px)' }}
        className="animate-panel-fade mt-4 hidden grid-cols-1 gap-5 border-t border-[var(--line)] pt-4 md:grid lg:mt-4 lg:grid-cols-12 lg:gap-7 lg:pt-4 2xl:mt-5 2xl:gap-8 2xl:pt-5"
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
  