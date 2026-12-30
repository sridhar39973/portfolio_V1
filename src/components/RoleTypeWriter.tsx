import React, { useEffect, useMemo, useState } from 'react';

interface RoleTypewriterProps {
  roleLine: string;
}

type TypePhase = 'typing' | 'pause-full' | 'deleting' | 'pause-empty';

export const RoleTypewriter: React.FC<RoleTypewriterProps> = ({ roleLine }) => {
  const phrases = useMemo(
    () =>
      roleLine
        .split(' · ')
        .map((part) => part.trim())
        .filter(Boolean),
    [roleLine]
  );

  const longestPhrase = useMemo(() => {
    if (phrases.length === 0) return roleLine;
    return phrases.reduce((longest, current) =>
      current.length > longest.length ? current : longest
    );
  }, [phrases, roleLine]);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isHidden, setIsHidden] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.visibilityState === 'hidden';
  });

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState<TypePhase>('typing');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibilityChange = () => {
      setIsHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || isHidden || phrases.length === 0) return;

    const currentPhrase = phrases[phraseIndex % phrases.length];
    let delay = 55;
    let callback: () => void;

    if (phase === 'typing') {
      if (charCount < currentPhrase.length) {
        // ~55ms per character with natural ±15ms jitter (40ms–70ms)
        delay = 55 + Math.round((Math.random() * 2 - 1) * 15);
        callback = () => setCharCount((prev) => prev + 1);
      } else {
        delay = 0;
        callback = () => setPhase('pause-full');
      }
    } else if (phase === 'pause-full') {
      delay = 1600;
      callback = () => setPhase('deleting');
    } else if (phase === 'deleting') {
      if (charCount > 0) {
        delay = 30;
        callback = () => setCharCount((prev) => Math.max(0, prev - 1));
      } else {
        delay = 0;
        callback = () => setPhase('pause-empty');
      }
    } else {
      delay = 300;
      callback = () => {
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        setPhase('typing');
      };
    }

    const timerId = window.setTimeout(callback, delay);
    return () => window.clearTimeout(timerId);
  }, [reducedMotion, isHidden, phrases, phraseIndex, charCount, phase]);

  // Under prefers-reduced-motion, display all three original phrases statically with no caret
  if (reducedMotion || phrases.length === 0) {
    if (phrases.length < 3) {
      return <span aria-hidden="true">{roleLine}</span>;
    }
    const secondLine = phrases.slice(2).join(' · ');
    return (
      <span aria-hidden="true">
        <span>{phrases.slice(0, 2).join(' · ')}</span>
        <span className="hidden lg:inline"> · </span>
        <span className="block lg:inline">
          {secondLine.split(/(AI-\S+)/).map((chunk, i) =>
            chunk.startsWith('AI-') ? (
              <span key={i} className="whitespace-nowrap">
                {chunk}
              </span>
            ) : (
              chunk
            )
          )}
        </span>
      </span>
    );
  }

  const activePhrase = phrases[phraseIndex % phrases.length];
  const displayedText = activePhrase.slice(0, charCount);
  const isPaused = phase === 'pause-full' || phase === 'pause-empty';

  return (
    <span aria-hidden="true" className="grid w-full">
      {/* Invisible spacer reserves the exact height of the longest phrase across all widths */}
      <span className="invisible col-start-1 row-start-1 select-none break-words">
        {longestPhrase}
        <span className="ml-[1px] inline-block h-[1.15em] w-[2px] align-[-0.18em]" />
      </span>
      <span className="col-start-1 row-start-1 break-words">
        {displayedText}
        <span
          className={`ml-[1px] inline-block h-[1.15em] w-[2px] align-[-0.18em] bg-current ${
            isPaused ? 'animate-role-caret' : ''
          }`}
        />
      </span>
    </span>
  );
};
