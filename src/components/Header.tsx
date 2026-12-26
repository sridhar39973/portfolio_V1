import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

interface HeaderProps {
  name: string;
  theme: 'dark' | 'light';
  activeSection?: string;
  activePage?: 'home' | 'contact';
  onNavigate?: (href: string) => void;
  onToggleTheme: () => void;
}

const PRIMARY_NAV = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Appreciation', href: '#appreciation' },
  { label: 'Education', href: '#education' },
];

const MOBILE_NAV = [
  ...PRIMARY_NAV,
  { label: 'Contact', href: '#contact' },
];

export const Header: React.FC<HeaderProps> = ({
  name,
  theme,
  activeSection = 'hero',
  activePage = 'home',
  onNavigate,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (activePage === 'contact') {
        setProgress(0);
        return;
      }
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activePage]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return;
    event.preventDefault();
    document.body.style.overflow = '';
    setMobileOpen(false);
    onNavigate(href);
  };

  const handleMobileNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    document.body.style.overflow = '';
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    const targetId = href.slice(1);
    window.requestAnimationFrame(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';
      if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior });
      } else {
        const target = document.getElementById(targetId);
        if (target) {
          const headerEl = document.querySelector('header');
          const headerOffset = headerEl ? headerEl.getBoundingClientRect().height : 56;
          const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
          window.scrollTo({ top, behavior });
        }
      }
      if (window.location.hash !== href) {
        window.history.replaceState(null, '', href);
      }
    });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[45] w-full transition-colors duration-200 ${
          scrolled || mobileOpen
            ? 'bg-[var(--canvas)]/95 backdrop-blur-md border-b border-[var(--line)]'
            : 'bg-[var(--canvas)] border-b border-transparent'
        }`}
      >
        {/* Subtle scroll progress hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[var(--accent-text)] opacity-75 transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
        <div className="mx-auto flex h-[var(--header-height)] max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 md:gap-4 lg:gap-6 lg:px-10 xl:px-12">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            className="inline-flex min-h-11 items-center font-display text-xl font-bold leading-none tracking-tight text-[var(--ink)] hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 md:h-10 md:min-h-0 md:text-2xl"
          >
            {name}
          </a>

          {/* Zone 2: Concise single-line text navigation links with active scroll-spy highlight */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center md:gap-3.5 md:text-[13.5px] lg:gap-6 lg:text-[14.5px] xl:gap-7 xl:text-[15px] font-medium leading-none text-[var(--ink-secondary)]"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = activePage === 'home' && activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative inline-flex h-10 items-center transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-1.5 after:left-0 after:h-[1.5px] after:bg-[var(--accent-text)] after:transition-all after:duration-200 ${
                    isActive
                      ? 'font-semibold text-[var(--accent-text)] after:w-full'
                      : 'hover:text-[var(--ink)] after:w-0 hover:after:w-full'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme switch + primary Contact action + mobile toggle */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              role="switch"
              aria-checked={theme === 'light'}
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className={`relative inline-flex h-9 w-[60px] cursor-pointer items-center justify-between rounded-full border p-1 transition-colors duration-200 whitespace-nowrap shrink-0 sm:h-10 sm:w-[76px] ${
                theme === 'dark'
                  ? 'border-[#3B82F6]/65 bg-[#111C33] shadow-[inset_0_1px_4px_rgba(0,0,0,0.45),0_0_0_1px_rgba(59,130,246,0.12)] hover:border-[#60A5FA]'
                  : 'border-[#1E40AF]/35 bg-[#EBF1F8] shadow-[inset_0_1px_3px_rgba(30,64,175,0.14)] hover:border-[#1E40AF]/75'
              }`}
            >
              {/* Sliding active thumb */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-1/2 left-1 h-6.5 w-6.5 -translate-y-1/2 rounded-full transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-7.5 sm:w-7.5 ${
                  theme === 'dark'
                    ? 'translate-x-0 bg-gradient-to-b from-[#3B82F6] to-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_2px_6px_rgba(37,99,235,0.45)]'
                    : 'translate-x-[24px] sm:translate-x-[36px] bg-gradient-to-b from-[#2563EB] to-[#1E40AF] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_6px_rgba(30,64,175,0.35)]'
                }`}
              />
              <span
                className={`relative z-10 flex h-6.5 w-6.5 items-center justify-center transition-colors duration-200 sm:h-7.5 sm:w-7.5 ${
                  theme === 'dark' ? 'text-white' : 'text-[#475569]'
                }`}
              >
                <Moon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </span>
              <span
                className={`relative z-10 flex h-6.5 w-6.5 items-center justify-center transition-colors duration-200 sm:h-7.5 sm:w-7.5 ${
                  theme === 'light' ? 'text-white' : 'text-[#93C5FD]'
                }`}
              >
                <Sun className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </span>
            </button>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              aria-current={activePage === 'contact' ? 'page' : undefined}
              className={`btn-primary inline-flex min-h-11 h-11 items-center justify-center rounded-md px-2.5 text-xs font-semibold leading-none whitespace-nowrap shrink-0 md:h-10 md:min-h-0 md:rounded-lg md:px-5 md:text-[15px] sm:h-10 sm:rounded-lg sm:px-4 sm:text-sm ${
                activePage === 'contact'
                  ? 'ring-2 ring-[var(--accent-text)] ring-offset-2 ring-offset-[var(--canvas)]'
                  : ''
              }`}
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors md:hidden shrink-0"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay + Backdrop (rendered outside <header> so backdrop-blur never traps position: fixed) */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="no-print fixed inset-x-0 top-[var(--header-height)] bottom-0 z-[41] bg-black/50 backdrop-blur-[2px] md:hidden"
          />
          <nav
            aria-label="Mobile navigation"
            className="no-print fixed inset-x-0 top-[var(--header-height)] z-[42] max-h-[calc(100dvh-var(--header-height))] overflow-y-auto border-t border-b border-[var(--line)] bg-[var(--canvas)] px-4 py-3 shadow-2xl sm:px-6 md:hidden"
          >
            <div className="flex flex-col divide-y divide-[var(--line)]">
              {MOBILE_NAV.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleMobileNavClick(e, item.href)}
                    className={`flex min-h-12 items-center justify-between py-2.5 text-base transition-colors ${
                      isActive
                        ? 'font-semibold text-[var(--accent-text)]'
                        : 'font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[var(--accent-text)]" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </div>
          </nav>
        </>
      )}
    </>
  );
};
