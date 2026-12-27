import React, { useEffect, useImperativeHandle, useRef } from 'react';

export interface MobileMarqueeStripHandle {
  nudge: (deltaPx: number) => void;
  focusChild: (child: HTMLElement) => void;
}

interface MobileMarqueeStripProps {
  children: React.ReactNode;
  gapClassName?: string;
  speedPxPerSec?: number;
  pauseDurationMs?: number;
  returnDurationMs?: number;
  containerClassName?: string;
  role?: string;
  ariaLabel?: string;
  thumbRef?: React.RefObject<HTMLDivElement | null>;
  thumbTrackRef?: React.RefObject<HTMLDivElement | null>;
  onEdgeChange?: (edges: { canLeft: boolean; canRight: boolean }) => void;
}

type CyclePhase = 'hold-start' | 'forward' | 'hold-end' | 'returning';

export const MobileMarqueeStrip = React.forwardRef<
  MobileMarqueeStripHandle,
  MobileMarqueeStripProps
>(
  (
    {
      children,
      gapClassName = 'gap-1.5',
      speedPxPerSec = 32,
      pauseDurationMs = 1000,
      returnDurationMs = 550,
      containerClassName = '',
      role,
      ariaLabel,
      thumbRef,
      thumbTrackRef,
      onEdgeChange,
    },
    ref
  ) => {
    const outerRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    const posRef = useRef(0);
    const maxOffsetRef = useRef(0);
    const clientWidthRef = useRef(0);
    const scrollWidthRef = useRef(0);
    const thumbWidthRef = useRef(40);
    const thumbTrackWidthRef = useRef(0);
    const pausedUntilRef = useRef(0);
    const targetTweenRef = useRef<{
      startPos: number;
      targetPos: number;
      startedAt: number;
      duration: number;
    } | null>(null);

    const lastEdgesRef = useRef<{ canLeft: boolean; canRight: boolean }>({
      canLeft: false,
      canRight: false,
    });
    const onEdgeChangeRef = useRef(onEdgeChange);
    onEdgeChangeRef.current = onEdgeChange;

    const applyPosition = (nextPos: number) => {
      const track = trackRef.current;
      const maxOffset = maxOffsetRef.current;
      const clamped = Math.max(0, Math.min(maxOffset, nextPos));
      posRef.current = clamped;

      if (track) {
        if (maxOffset > 4 && window.innerWidth < 768) {
          track.style.transform = `translate3d(${-clamped}px, 0, 0)`;
        } else {
          track.style.transform = '';
        }
      }

      const thumb = thumbRef?.current;
      if (thumb) {
        const trackWidth = thumbTrackWidthRef.current;
        if (maxOffset > 4 && trackWidth > 0) {
          const tWidth = thumbWidthRef.current;
          const ratio = Math.min(1, Math.max(0, clamped / maxOffset));
          const x = ratio * (trackWidth - tWidth);
          thumb.style.transform = `translate3d(${x}px, 0, 0)`;
        } else {
          thumb.style.transform = 'translate3d(0px, 0, 0)';
        }
      }

      if (onEdgeChangeRef.current) {
        const canLeft = maxOffset > 4 && clamped > 4;
        const canRight = maxOffset > 4 && clamped < maxOffset - 4;
        if (
          canLeft !== lastEdgesRef.current.canLeft ||
          canRight !== lastEdgesRef.current.canRight
        ) {
          lastEdgesRef.current = { canLeft, canRight };
          onEdgeChangeRef.current({ canLeft, canRight });
        }
      }
    };

    useImperativeHandle(ref, () => ({
      nudge: (deltaPx: number) => {
        if (typeof window === 'undefined' || window.innerWidth >= 768) return;
        const maxOffset = maxOffsetRef.current;
        if (maxOffset <= 4) return;
        const now = performance.now();
        pausedUntilRef.current = now + 2400;
        const target = Math.max(0, Math.min(maxOffset, posRef.current + deltaPx));
        targetTweenRef.current = {
          startPos: posRef.current,
          targetPos: target,
          startedAt: now,
          duration: 380,
        };
      },
      focusChild: (child: HTMLElement) => {
        if (typeof window === 'undefined' || window.innerWidth >= 768) return;
        const maxOffset = maxOffsetRef.current;
        const clientW = clientWidthRef.current;
        if (maxOffset <= 4 || clientW <= 0) return;

        const childLeft = child.offsetLeft;
        const childRight = childLeft + child.offsetWidth;
        const currentPos = posRef.current;
        let target = currentPos;

        if (childLeft < currentPos + 8) {
          target = Math.max(0, childLeft - 8);
        } else if (childRight > currentPos + clientW - 8) {
          target = Math.min(maxOffset, childRight - clientW + 8);
        }

        const now = performance.now();
        pausedUntilRef.current = now + 2400;
        if (Math.abs(target - currentPos) > 1) {
          targetTweenRef.current = {
            startPos: currentPos,
            targetPos: target,
            startedAt: now,
            duration: 260,
          };
        }
      },
    }));

    useEffect(() => {
      if (typeof window === 'undefined') return;
      const outer = outerRef.current;
      const track = trackRef.current;
      if (!outer || !track) return;

      const measure = () => {
        if (window.innerWidth >= 768) {
          maxOffsetRef.current = 0;
          clientWidthRef.current = outer.clientWidth;
          scrollWidthRef.current = outer.clientWidth;
          posRef.current = 0;
          targetTweenRef.current = null;
          track.style.transform = '';
          if (onEdgeChangeRef.current && (lastEdgesRef.current.canLeft || lastEdgesRef.current.canRight)) {
            lastEdgesRef.current = { canLeft: false, canRight: false };
            onEdgeChangeRef.current({ canLeft: false, canRight: false });
          }
          return;
        }

        const clientW = outer.clientWidth;
        const scrollW = track.scrollWidth;
        const maxOffset = Math.max(0, scrollW - clientW);

        clientWidthRef.current = clientW;
        scrollWidthRef.current = scrollW;
        maxOffsetRef.current = maxOffset;

        const thumbTrack = thumbTrackRef?.current;
        const thumb = thumbRef?.current;
        if (thumbTrack && thumb) {
          const trackW = thumbTrack.clientWidth;
          thumbTrackWidthRef.current = trackW;
          if (maxOffset > 4 && scrollW > 0 && trackW > 0) {
            const tWidth = Math.max(40, (clientW / scrollW) * trackW);
            thumbWidthRef.current = tWidth;
            thumb.style.width = `${tWidth}px`;
          } else {
            thumbWidthRef.current = trackW;
            thumb.style.width = '100%';
          }
        }

        applyPosition(posRef.current);
      };

      measure();
      window.addEventListener('resize', measure, { passive: true });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
      if (ro) {
        ro.observe(outer);
        ro.observe(track);
        if (thumbTrackRef?.current) ro.observe(thumbTrackRef.current);
      }

      return () => {
        window.removeEventListener('resize', measure);
        ro?.disconnect();
      };
    }, [thumbRef, thumbTrackRef]);

    useEffect(() => {
      const outer = outerRef.current;
      if (!outer || typeof window === 'undefined') return;

      let rafId = 0;
      let lastTime = performance.now();
      let phase: CyclePhase = 'hold-start';
      let phaseStartedAt = performance.now();
      let returnStartPos = 0;

      // Touch drag tracking without blocking vertical scrolling
      let touchDragging = false;
      let touchAxisLocked: 'x' | 'y' | null = null;
      let touchStartX = 0;
      let touchStartY = 0;
      let touchStartPos = 0;

      const onTouchStart = (e: TouchEvent) => {
        if (window.innerWidth >= 768 || maxOffsetRef.current <= 4) return;
        const t = e.touches[0];
        if (!t) return;
        touchDragging = true;
        touchAxisLocked = null;
        touchStartX = t.clientX;
        touchStartY = t.clientY;
        touchStartPos = posRef.current;
        targetTweenRef.current = null;
        pausedUntilRef.current = performance.now() + 2600;
      };

      const onTouchMove = (e: TouchEvent) => {
        if (!touchDragging || window.innerWidth >= 768) return;
        const t = e.touches[0];
        if (!t) return;
        const dx = t.clientX - touchStartX;
        const dy = t.clientY - touchStartY;

        if (!touchAxisLocked) {
          if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
          touchAxisLocked = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        }

        if (touchAxisLocked === 'x') {
          pausedUntilRef.current = performance.now() + 2600;
          applyPosition(touchStartPos - dx);
        } else {
          touchDragging = false;
        }
      };

      const onTouchEnd = () => {
        if (!touchDragging) return;
        touchDragging = false;
        touchAxisLocked = null;
        pausedUntilRef.current = performance.now() + 2000;
        phase = 'forward';
        phaseStartedAt = performance.now();
      };

      outer.addEventListener('touchstart', onTouchStart, { passive: true });
      outer.addEventListener('touchmove', onTouchMove, { passive: true });
      outer.addEventListener('touchend', onTouchEnd, { passive: true });
      outer.addEventListener('touchcancel', onTouchEnd, { passive: true });

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const step = (now: number) => {
        const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
        lastTime = now;

        const maxOffset = maxOffsetRef.current;

        if (!reducedMotion && window.innerWidth < 768 && maxOffset > 4) {
          const tween = targetTweenRef.current;
          if (tween) {
            const t = Math.min(1, (now - tween.startedAt) / tween.duration);
            const eased =
              t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            applyPosition(tween.startPos + (tween.targetPos - tween.startPos) * eased);
            if (t >= 1) {
              targetTweenRef.current = null;
            }
          } else if (touchDragging || now < pausedUntilRef.current) {
            phase = 'forward';
            phaseStartedAt = now;
          } else if (phase === 'hold-start') {
            if (posRef.current !== 0) {
              applyPosition(0);
            }
            if (now - phaseStartedAt >= pauseDurationMs) {
              phase = 'forward';
              phaseStartedAt = now;
            }
          } else if (phase === 'forward') {
            const next = posRef.current + speedPxPerSec * dt;
            if (next >= maxOffset) {
              applyPosition(maxOffset);
              phase = 'hold-end';
              phaseStartedAt = now;
            } else {
              applyPosition(next);
            }
          } else if (phase === 'hold-end') {
            if (now - phaseStartedAt >= pauseDurationMs) {
              phase = 'returning';
              phaseStartedAt = now;
              returnStartPos = posRef.current;
            }
          } else if (phase === 'returning') {
            const t = Math.min(1, (now - phaseStartedAt) / returnDurationMs);
            const eased =
              t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            const next = Math.max(0, returnStartPos * (1 - eased));
            applyPosition(next);
            if (t >= 1) {
              applyPosition(0);
              phase = 'hold-start';
              phaseStartedAt = now;
            }
          }
        }

        rafId = window.requestAnimationFrame(step);
      };

      rafId = window.requestAnimationFrame(step);

      return () => {
        window.cancelAnimationFrame(rafId);
        outer.removeEventListener('touchstart', onTouchStart);
        outer.removeEventListener('touchmove', onTouchMove);
        outer.removeEventListener('touchend', onTouchEnd);
        outer.removeEventListener('touchcancel', onTouchEnd);
      };
    }, [speedPxPerSec, pauseDurationMs, returnDurationMs]);

    return (
      <div
        ref={outerRef}
        role={role}
        aria-label={ariaLabel}
        className={`touch-pan-y overflow-hidden md:flex md:flex-wrap md:overflow-visible ${gapClassName} ${containerClassName}`}
      >
        <div
          ref={trackRef}
          className={`relative flex w-max flex-nowrap items-center will-change-transform md:contents ${gapClassName}`}
        >
          {children}
        </div>
      </div>
    );
  }
);

MobileMarqueeStrip.displayName = 'MobileMarqueeStrip';
