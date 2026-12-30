import React, { useEffect, useRef } from 'react';

interface CountUpMetricProps {
  value: string;
  durationMs?: number;
  staggerMs?: number;
  initialDelayMs?: number;
}

interface ParsedMetric {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
}

function parseMetricValue(raw: string): ParsedMetric | null {
  const match = raw.match(/^([^0-9-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const target = Number.parseFloat(numStr);
  if (!Number.isFinite(target)) return null;
  const decimalIdx = numStr.indexOf('.');
  const decimals = decimalIdx === -1 ? 0 : numStr.length - decimalIdx - 1;
  return { prefix, target, decimals, suffix };
}

function formatMetric(parsed: ParsedMetric, current: number): string {
  const formatted =
    parsed.decimals > 0 ? current.toFixed(parsed.decimals) : Math.round(current).toString();
  return `${parsed.prefix}${formatted}${parsed.suffix}`;
}

export const CountUpMetric: React.FC<CountUpMetricProps> = ({
  value,
  durationMs = 1100,
  staggerMs = 0,
  initialDelayMs = 320,
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const display = displayRef.current;
    if (!container || !display) return;

    const parsed = parseMetricValue(value);
    if (!parsed) {
      display.textContent = value;
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      display.textContent = value;
      return;
    }

    let rafId = 0;
    let delayTimerId = 0;
    let isCurrentlyVisible = false;
    let hasRunOnce = false;

    const cancelPending = () => {
      if (delayTimerId) {
        window.clearTimeout(delayTimerId);
        delayTimerId = 0;
      }
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startAnimation = () => {
      cancelPending();
      display.textContent = formatMetric(parsed, 0);

      const totalDelay = (hasRunOnce ? 0 : initialDelayMs) + staggerMs;
      hasRunOnce = true;

      delayTimerId = window.setTimeout(() => {
        const startedAt = performance.now();

        const tick = (now: number) => {
          const progress = Math.min(1, Math.max(0, (now - startedAt) / durationMs));
          // Fast initial climb with smooth deceleration into the exact final value.
          const eased = 1 - Math.pow(1 - progress, 3);
          if (progress >= 1) {
            display.textContent = value;
            rafId = 0;
            return;
          }
          display.textContent = formatMetric(parsed, parsed.target * eased);
          rafId = window.requestAnimationFrame(tick);
        };

        rafId = window.requestAnimationFrame(tick);
      }, totalDelay);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!isCurrentlyVisible) {
              isCurrentlyVisible = true;
              startAnimation();
            }
          } else {
            isCurrentlyVisible = false;
            cancelPending();
            display.textContent = formatMetric(parsed, 0);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(container);

    return () => {
      cancelPending();
      observer.disconnect();
    };
  }, [value, durationMs, staggerMs, initialDelayMs]);

  const parsed = parseMetricValue(value);
  const initialText = parsed ? formatMetric(parsed, 0) : value;

  return (
    <span ref={containerRef} className="inline-block tabular-nums">
      <span className="sr-only">{value}</span>
      <span ref={displayRef} aria-hidden="true">
        {initialText}
      </span>
    </span>
  );
};
