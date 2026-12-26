  import React, { useEffect, useRef, useState } from 'react';

  interface RevealProps {
    children: React.ReactNode;
    className?: string;
    delayMs?: number;
    crisp?: boolean;
    repeat?: boolean;
  }

  export const Reveal: React.FC<RevealProps> = ({
    children,
    className = '',
    delayMs = 0,
    crisp = false,
    repeat = false,
  }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      const node = ref.current;
      if (!node) return;

      if (
        typeof window === 'undefined' ||
        !('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        setVisible(true);
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setVisible(true);
              if (!repeat) {
                observer.unobserve(entry.target);
              }
            } else if (repeat) {
              setVisible(false);
            }
          }
        },
        {
          threshold: repeat ? 0.05 : 0.08,
          rootMargin: repeat ? '0px' : '0px 0px -36px 0px',
        }
      );

      observer.observe(node);
      return () => observer.disconnect();
    }, [repeat]);

    const activeDelayClass =
      delayMs >= 300
        ? 'delay-[300ms]'
        : delayMs >= 240
          ? 'delay-[240ms]'
          : delayMs >= 180
            ? 'delay-[180ms]'
            : delayMs >= 120
              ? 'delay-[120ms]'
              : delayMs >= 60
                ? 'delay-[60ms]'
                : 'delay-0';

    const delayClass = visible ? activeDelayClass : 'delay-0';

    const motionClass = crisp
      ? visible
        ? 'duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] opacity-100 translate-y-0'
        : 'duration-150 ease-out opacity-0 translate-y-2'
      : visible
        ? 'duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] opacity-100 translate-y-0'
        : 'duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] opacity-0 translate-y-4';

    return (
      <div ref={ref} className={`transform transition-all ${delayClass} ${motionClass} ${className}`}>
        {children}
      </div>
    );
  };
