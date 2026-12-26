import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Copy,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import { AppreciationShowcase } from './components/AppreciationShowcase';
import { ArchitectureBlueprint } from './components/ArchitectureBlueprint';
import { Header } from './components/Header';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ResumeModal } from './components/ResumeModal';
import { Reveal } from './components/Reveal';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import { PortfolioData, ProjectCategory, ProjectItem } from './types/portfolio';

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="24" height="24" rx="5" className="fill-[#1E40AF] dark:fill-[#0A66C2]" />
    <path
      d="M8.05 9.8H5.3V18.6H8.05V9.8ZM6.68 5.4C5.8 5.4 5.1 6.1 5.1 6.98C5.1 7.85 5.8 8.55 6.68 8.55C7.55 8.55 8.25 7.85 8.25 6.98C8.25 6.1 7.55 5.4 6.68 5.4ZM18.9 13.55C18.9 10.87 17.47 9.62 15.56 9.62C14.02 9.62 13.33 10.47 12.95 11.06V9.8H10.2C10.24 10.58 10.2 18.6 10.2 18.6H12.95V13.69C12.95 13.42 12.97 13.16 13.05 12.97C13.26 12.44 13.75 11.89 14.57 11.89C15.64 11.89 16.07 12.71 16.07 13.91V18.6H18.82L18.9 13.55Z"
      fill="#FFFFFF"
    />
  </svg>
);

const GitHubBadgeIcon: React.FC<{ className?: string }> = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="24" height="24" rx="5" className="fill-[#1E40AF] dark:fill-[#0A66C2]" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 4.75C7.99 4.75 4.75 7.99 4.75 12C4.75 15.2 6.83 17.92 9.71 18.88C10.07 18.95 10.2 18.72 10.2 18.53V17.16C8.19 17.6 7.77 16.19 7.77 16.19C7.44 15.35 6.97 15.13 6.97 15.13C6.31 14.68 7.02 14.69 7.02 14.69C7.75 14.74 8.13 15.44 8.13 15.44C8.78 16.55 9.83 16.23 10.24 16.04C10.31 15.57 10.5 15.25 10.71 15.07C9.1 14.89 7.41 14.27 7.41 11.49C7.41 10.7 7.69 10.05 8.15 9.54C8.08 9.36 7.83 8.62 8.22 7.62C8.22 7.62 8.83 7.43 10.21 8.36C10.78 8.2 11.4 8.12 12.01 8.12C12.62 8.12 13.24 8.2 13.81 8.36C15.19 7.43 15.8 7.62 15.8 7.62C16.19 8.62 15.94 9.36 15.87 9.54C16.33 10.05 16.61 10.7 16.61 11.49C16.61 14.28 14.91 14.89 13.3 15.07C13.56 15.29 13.79 15.73 13.79 16.4V18.53C13.79 18.72 13.92 18.95 14.29 18.88C17.17 17.92 19.25 15.2 19.25 12C19.25 7.99 16.01 4.75 12 4.75Z"
      fill="#FFFFFF"
    />
  </svg>
);

const EmailBadgeIcon: React.FC<{ className?: string }> = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="24" height="24" rx="5" className="fill-[#1E40AF] dark:fill-[#0A66C2]" />
    <path
      d="M6 7.5H18C18.55 7.5 19 7.95 19 8.5V15.5C19 16.05 18.55 16.5 18 16.5H6C5.45 16.5 5 16.05 5 15.5V8.5C5 7.95 5.45 7.5 6 7.5Z"
      stroke="#FFFFFF"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path
      d="M5.6 8.3L12 12.6L18.4 8.3"
      stroke="#FFFFFF"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ResumeBadgeIcon: React.FC<{ className?: string }> = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="24" height="24" rx="5" className="fill-[#1E40AF] dark:fill-[#0A66C2]" />
    <path
      d="M8.5 5.5H13.6L17 8.9V17.5C17 18.05 16.55 18.5 16 18.5H8.5C7.95 18.5 7.5 18.05 7.5 17.5V6.5C7.5 5.95 7.95 5.5 8.5 5.5Z"
      stroke="#FFFFFF"
      strokeWidth="1.55"
      strokeLinejoin="round"
    />
    <path
      d="M13.4 5.6V9H16.8M9.8 12.3H14.6M9.8 15H13.2"
      stroke="#FFFFFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const STORAGE_KEY = 'sridhar_portfolio_data_v5';
const THEME_STORAGE_KEY = 'sridhar_theme_v1';

const PROJECT_FILTERS: ProjectCategory[] = [
  'All',
  'Serverless Pipelines',
  'EMR Integrations',
  'Calendar & Sync',
];

const SECTION_IDS = [
  'hero',
  'about',
  'experience',
  'projects',
  'skills',
  'appreciation',
  'education',
] as const;

function loadSavedPortfolio(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = JSON.parse(raw) as PortfolioData;
    if (
      parsed?.profile?.name &&
      Array.isArray(parsed.projects) &&
      Array.isArray(parsed.certifications) &&
      Array.isArray(parsed.pipelineStages)
    ) {
      return {
        ...parsed,
        experience: Array.isArray(parsed.experience)
          ? parsed.experience.filter(
              (exp) =>
                !(
                  exp.id === 'exp-current' &&
                  exp.company === 'Current Company (Update in Editor)'
                )
            )
          : DEFAULT_PORTFOLIO.experience,
      };
    }
    return DEFAULT_PORTFOLIO;
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light') return 'light';
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

export default function App() {
  const [portfolio] = useState<PortfolioData>(loadSavedPortfolio);
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [projectAdvanceRequest, setProjectAdvanceRequest] = useState<{
    projectId: string;
    token: number;
  } | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activePipelineIndex, setActivePipelineIndex] = useState(0);
  const [pipelinePaused, setPipelinePaused] = useState(false);
  const [isContactPage, setIsContactPage] = useState<boolean>(
    () => typeof window !== 'undefined' && window.location.hash === '#contact'
  );
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  // Contact form local state
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);
  const [lastDraft, setLastDraft] = useState<{ mailtoUrl: string; plainText: string } | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  // Mobile interactive UI state
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [expandedExperience, setExpandedExperience] = useState<Record<string, boolean>>({});
  const projectFiltersRef = useRef<HTMLDivElement>(null);
  const filterTrackRef = useRef<HTMLDivElement>(null);
  const filterThumbRef = useRef<HTMLDivElement>(null);
  const upBtnRef = useRef<HTMLAnchorElement>(null);
  const filtersPausedUntilRef = useRef<number>(0);
  const filtersPosRef = useRef<number>(0);
  const [canScrollFiltersLeft, setCanScrollFiltersLeft] = useState(false);
  const [canScrollFiltersRight, setCanScrollFiltersRight] = useState(false);

  const syncFilterProgress = () => {
    const el = projectFiltersRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollFiltersLeft(el.scrollLeft > 4);
    setCanScrollFiltersRight(maxScroll > 4 && el.scrollLeft < maxScroll - 4);

    const track = filterTrackRef.current;
    const thumb = filterThumbRef.current;
    if (track && thumb) {
      const trackWidth = track.clientWidth;
      if (maxScroll > 4 && el.scrollWidth > 0 && trackWidth > 0) {
        const thumbWidth = Math.max(40, (el.clientWidth / el.scrollWidth) * trackWidth);
        const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
        thumb.style.width = `${thumbWidth}px`;
        thumb.style.transform = `translateX(${ratio * (trackWidth - thumbWidth)}px)`;
      } else {
        thumb.style.width = '100%';
        thumb.style.transform = 'translateX(0px)';
      }
    }
  };

  useEffect(() => {
    if (isContactPage) return;
    syncFilterProgress();
    window.addEventListener('resize', syncFilterProgress, { passive: true });
    return () => window.removeEventListener('resize', syncFilterProgress);
  }, [isContactPage]);

  // Smooth continuous horizontal auto-scroll on phone (<768px) using a float accumulator
  // so sub-pixel steps never get rounded back to 0 on integer-scrollLeft browsers.
  useEffect(() => {
    if (isContactPage) return;
    const el = projectFiltersRef.current;
    if (!el || typeof window === 'undefined') return;

    let rafId = 0;
    let lastTime = performance.now();
    let holdUntil = performance.now() + 600;
    let isPointerDown = false;
    filtersPosRef.current = el.scrollLeft;
    const speedPxPerSec = 40;

    const pauseForUser = () => {
      filtersPausedUntilRef.current = performance.now() + 2800;
      filtersPosRef.current = el.scrollLeft;
    };
    const onPointerDown = () => {
      isPointerDown = true;
      pauseForUser();
    };
    const onPointerUp = () => {
      isPointerDown = false;
      filtersPosRef.current = el.scrollLeft;
      filtersPausedUntilRef.current = performance.now() + 2200;
    };

    el.addEventListener('touchstart', onPointerDown, { passive: true });
    el.addEventListener('touchmove', pauseForUser, { passive: true });
    el.addEventListener('touchend', onPointerUp, { passive: true });
    el.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    el.addEventListener('wheel', pauseForUser, { passive: true });

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      if (window.innerWidth < 768) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 4) {
          if (!isPointerDown && now >= filtersPausedUntilRef.current && now >= holdUntil) {
            if (filtersPosRef.current >= maxScroll - 0.5) {
              // Loop strictly left-to-right: reset cleanly to start after holding at the end
              filtersPosRef.current = 0;
              el.scrollLeft = 0;
              holdUntil = now + 1200;
            } else {
              const next = Math.min(maxScroll, filtersPosRef.current + speedPxPerSec * dt);
              filtersPosRef.current = next;
              el.scrollLeft = next;
              if (next >= maxScroll) {
                holdUntil = now + 1800;
              }
            }
          } else if (isPointerDown || now < filtersPausedUntilRef.current) {
            filtersPosRef.current = el.scrollLeft;
          }
          syncFilterProgress();
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      el.removeEventListener('touchstart', onPointerDown);
      el.removeEventListener('touchmove', pauseForUser);
      el.removeEventListener('touchend', onPointerUp);
      el.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('wheel', pauseForUser);
    };
  }, [isContactPage]);

  useEffect(() => {
    const pageTitle = `${portfolio.profile.name} — Backend & Systems Portfolio`;
    document.title = pageTitle;

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const absoluteOgImage = `${window.location.origin}/og-card.jpg`;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.content = canonicalUrl;
    } else {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:url');
      meta.content = canonicalUrl;
      document.head.appendChild(meta);
    }

    const ogImage = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (ogImage) ogImage.content = absoluteOgImage;
    const twitterImage = document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]');
    if (twitterImage) twitterImage.content = absoluteOgImage;
  }, [portfolio.profile.name]);

  useEffect(() => {
    if (isContactPage) {
      setActiveSection('contact');
      setShowFloatingTop(false);
      return;
    }

    const ratios = new Map<string, number>();

    const selectCurrentSection = () => {
      const scrollY = window.scrollY;
      const isAtBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48;

      if (isAtBottom) {
        setActiveSection('education');
      } else {
        let bestId = 'hero';
        let bestRatio = 0;

        for (const id of SECTION_IDS) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestRatio === 0) {
          const headerEl = document.querySelector('header');
          const offset = (headerEl ? headerEl.getBoundingClientRect().height : 56) + 48;
          for (const id of SECTION_IDS) {
            const el = document.getElementById(id);
            if (!el) continue;
            const top = el.getBoundingClientRect().top + scrollY;
            if (scrollY + offset >= top) {
              bestId = id;
            }
          }
        }

        setActiveSection(bestId);
      }

      setShowFloatingTop(scrollY > 600 || isAtBottom);
    };

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
          }
          selectCurrentSection();
        },
        {
          threshold: [0, 0.15, 0.35, 0.55, 0.75],
          rootMargin: '-64px 0px -25% 0px',
        }
      );

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    }

    selectCurrentSection();
    window.addEventListener('scroll', selectCurrentSection, { passive: true });
    window.addEventListener('resize', selectCurrentSection, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', selectCurrentSection);
      window.removeEventListener('resize', selectCurrentSection);
    };
  }, [isContactPage]);

  // Adjust floating up arrow dynamically so it avoids colliding with page content
  useEffect(() => {
    let rafId = 0;

    const adjustArrow = (el: HTMLElement | null) => {
      if (!el) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const size = el.offsetWidth || (vw >= 768 ? 44 : 48);
      const cs = window.getComputedStyle(el);
      const edgeX = Math.max(vw >= 768 ? 24 : 16, parseFloat(cs.right) || 0);
      const edgeY = Math.max(vw >= 768 ? 24 : 16, parseFloat(cs.bottom) || 0);

      const restLeft = vw - edgeX - size;
      const restRight = restLeft + size;
      const restBottom = vh - edgeY;
      const restTop = restBottom - size;

      const targets = document.querySelectorAll<HTMLElement>(
        'main a, main button, main input, main textarea, main footer'
      );

      let collides = false;
      let lift = 0;
      const pad = 6;

      for (const target of targets) {
        if (target.offsetParent === null) continue;
        const rect = target.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) continue;
        if (rect.bottom < restTop - pad || rect.top > restBottom + pad) continue;
        if (rect.right < restLeft - pad || rect.left > restRight + pad) continue;

        collides = true;
        // Prefer nudging gently above low bottom-edge controls or footer text
        const needed = Math.ceil(restBottom - rect.top + 8);
        if (needed > lift) {
          lift = needed;
        }
      }

      const clampedLift = Math.min(lift, 76);
      el.style.transform = clampedLift > 0 ? `translateY(-${clampedLift}px)` : '';
      el.style.opacity = collides && lift > 76 ? '0.6' : '1';
    };

    const scheduleCheck = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        adjustArrow(upBtnRef.current);
      });
    };

    scheduleCheck();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });
    window.addEventListener('click', scheduleCheck, { passive: true });

    const mainEl = document.querySelector('main');
    const mutationObserver =
      mainEl && 'MutationObserver' in window
        ? new MutationObserver(scheduleCheck)
        : null;
    if (mainEl && mutationObserver) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true, attributes: true });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      mutationObserver?.disconnect();
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      window.removeEventListener('click', scheduleCheck);
    };
  }, [activeSection, showFloatingTop]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    if (pipelinePaused) return;
    const total = portfolio.pipelineStages.length;
    if (total === 0) return;
    const timer = window.setInterval(() => {
      setActivePipelineIndex((prev) => (prev + 1) % total);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [pipelinePaused, portfolio.pipelineStages.length]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return portfolio.projects;
    return portfolio.projects.filter((project) => project.category === activeFilter);
  }, [portfolio.projects, activeFilter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    if (!lastDraft) return;
    try {
      await navigator.clipboard.writeText(lastDraft.plainText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleContactSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setFormError('Please fill in your name and a short message.');
      setSubmittedNote(null);
      return;
    }
    setFormError(null);
    const trimmedName = senderName.trim();
    const trimmedMsg = message.trim();
    const rawSubject = `Portfolio inquiry from ${trimmedName}`;
    const rawBody = `Hi ${portfolio.profile.name},\n\n${trimmedMsg}\n\n— ${trimmedName}`;
    const mailtoUrl = `mailto:${portfolio.profile.email}?subject=${encodeURIComponent(rawSubject)}&body=${encodeURIComponent(rawBody)}`;

    setLastDraft({
      mailtoUrl,
      plainText: `To: ${portfolio.profile.email}\nSubject: ${rawSubject}\n\n${rawBody}`,
    });
    setCopiedDraft(false);
    window.location.href = mailtoUrl;
    setSubmittedNote(
      `Opening your email app addressed to ${portfolio.profile.email}. No default mail app? Copy the drafted message below.`
    );
    setSenderName('');
    setMessage('');
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleCloseProjectModal = () => {
    if (selectedProject && window.innerWidth < 768) {
      setProjectAdvanceRequest((prev) => ({
        projectId: selectedProject.id,
        token: (prev?.token ?? 0) + 1,
      }));
    }
    setSelectedProject(null);
  };

  const scrollToHref = (href: string, instant = false) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = instant || reduced ? 'auto' : 'smooth';
    if (href === '#top' || !href.startsWith('#')) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const target = document.getElementById(href.slice(1));
    if (!target) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const headerEl = document.querySelector('header');
    const headerOffset = headerEl ? headerEl.getBoundingClientRect().height : 56;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
    window.scrollTo({ top, behavior });
  };

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#contact') {
        setIsContactPage(true);
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setIsContactPage(false);
        if (hash && hash !== '#top') {
          window.setTimeout(() => scrollToHref(hash, true), 40);
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (href: string) => {
    if (href === '#contact') {
      setIsContactPage(true);
      if (window.location.hash !== '#contact') {
        window.history.pushState(null, '', '#contact');
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const nextUrl =
      href === '#top'
        ? `${window.location.pathname}${window.location.search}`
        : href;

    if (isContactPage) {
      setIsContactPage(false);
      window.history.pushState(null, '', nextUrl);
      window.requestAnimationFrame(() => {
        window.setTimeout(() => scrollToHref(href, true), 30);
      });
    } else {
      window.history.replaceState(null, '', nextUrl);
      scrollToHref(href, false);
    }
  };

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[var(--canvas)] pt-[var(--header-height)] text-[var(--ink)]">
      <Header
        name={portfolio.profile.name}
        theme={theme}
        activeSection={activeSection}
        activePage={isContactPage ? 'contact' : 'home'}
        onNavigate={handleNavigate}
        onToggleTheme={handleToggleTheme}
      />

      <main
        className={`mx-auto max-w-7xl px-4 sm:px-6 md:px-6 lg:px-12 ${
          isContactPage ? 'flex min-h-[calc(100dvh-var(--header-height))] flex-col' : ''
        }`}
      >
        {!isContactPage && (
        <>
        {/* Hero Section: Mobile executive priority; desktop 1024px+ exact single-screen fit */}
        <section id="hero" className="page-section page-section-hero flex flex-col gap-4 py-7 sm:py-9 lg:justify-evenly lg:gap-0 lg:py-0">
          <p className="animate-hero-enter order-1 w-full text-left text-[12.5px] font-semibold leading-snug text-[var(--accent-text)] sm:text-base md:text-lg lg:order-none lg:py-0 lg:text-[1.08rem] xl:text-[1.15rem] lg:whitespace-nowrap">
            {(() => {
              const parts = portfolio.profile.roleLine.split(' · ');
              if (parts.length < 3) return portfolio.profile.roleLine;
              const secondLine = parts.slice(2).join(' · ');
              return (
                <>
                  <span>{parts.slice(0, 2).join(' · ')}</span>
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
                </>
              );
            })()}
          </p>

          <div className="contents lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-10 xl:gap-12">
            <div className="order-2 flex min-w-0 flex-col justify-between gap-4 lg:order-none lg:col-span-7 lg:gap-0">
              <h1 className="animate-hero-enter animate-hero-delay-1 font-display text-[clamp(1.7rem,5.5vw,2.95rem)] font-bold leading-[1.08] tracking-tight text-[var(--ink)] lg:text-[clamp(1.85rem,3vw,2.95rem)] lg:leading-[1.07]">
                {portfolio.profile.heroHeadline}
              </h1>
              <p className="animate-hero-enter animate-hero-delay-2 max-w-2xl line-clamp-3 text-base leading-relaxed text-[var(--ink-secondary)] md:line-clamp-none md:text-[15px] xl:text-[17px]">
                {portfolio.profile.heroLead}
              </p>

              <div className="animate-hero-enter animate-hero-delay-3 flex flex-nowrap items-center gap-2 sm:gap-3 md:gap-4">
                <a
                  href="#projects"
                  className="btn-primary group inline-flex min-h-11 h-11 items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12.5px] font-bold text-white whitespace-nowrap shrink-0 sm:h-auto sm:min-h-[44px] sm:gap-2 sm:rounded-lg sm:px-5 sm:py-2 sm:text-[15px] xl:min-h-[46px] xl:px-6 xl:py-2.5"
                >
                  <span className="relative z-10">View Projects</span>
                  <ArrowRight className="relative z-10 h-3.5 w-3.5 stroke-[2.5] transition-transform duration-150 group-hover:translate-x-1 sm:h-4 sm:w-4" />
                </a>
                <a
                  href="#architecture"
                  className="btn-secondary inline-flex min-h-11 h-11 items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold whitespace-nowrap shrink-0 sm:h-auto sm:min-h-[44px] sm:gap-2 sm:rounded-lg sm:px-5 sm:py-2 sm:text-[15px] xl:min-h-[46px] xl:py-2.5"
                >
                  System Architecture
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-text)] stroke-[2.25] sm:h-4 sm:w-4" />
                </a>
              </div>

              {/* Front-Page Direct Profile & Resume Hyperlinks */}
              <div
                aria-label="Direct links"
                className="animate-hero-enter animate-hero-delay-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[13px] font-medium text-[var(--ink-secondary)] sm:justify-start sm:gap-x-5 sm:text-[14px] md:text-[15px] lg:gap-y-2 xl:gap-x-6"
              >
                <a
                  href={portfolio.profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 hover:text-[var(--accent-text)] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline sm:gap-2 lg:min-h-[36px]"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]" />
                  LinkedIn
                </a>
                <a
                  href={portfolio.profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 hover:text-[var(--accent-text)] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline sm:gap-2 lg:min-h-[36px]"
                >
                  <GitHubBadgeIcon className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]" />
                  GitHub
                </a>
                <a
                  href={`mailto:${portfolio.profile.email}`}
                  className="inline-flex min-h-11 items-center gap-1.5 hover:text-[var(--accent-text)] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline sm:gap-2 lg:min-h-[36px]"
                >
                  <EmailBadgeIcon className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]" />
                  Email
                </a>
                {portfolio.profile.resumeUrl?.trim() ? (
                  <a
                    href={portfolio.profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent-text)] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline sm:gap-2 lg:min-h-[36px]"
                  >
                    <ResumeBadgeIcon className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]" />
                    Resume
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex min-h-11 items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent-text)] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline sm:gap-2 lg:min-h-[36px]"
                  >
                    <ResumeBadgeIcon className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]" />
                    Resume
                  </button>
                )}
              </div>

              <div className="animate-hero-enter animate-hero-delay-4 pt-1 lg:pt-0 lg:pb-0.5">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] font-medium text-[var(--ink)]">
                  {portfolio.profile.location.split('·').map((part, idx) => {
                    const trimmed = part.trim();
                    const isLocation = idx === 0;
                    return (
                      <React.Fragment key={trimmed}>
                        {idx > 0 && (
                          <span
                            aria-hidden="true"
                            className="hidden h-4 w-[1px] bg-[var(--line-strong)] sm:inline-block"
                          />
                        )}
                        <span className="inline-flex items-center gap-2 sm:whitespace-nowrap">
                          {isLocation ? (
                            <MapPin className="h-4 w-4 text-[var(--accent-text)] shrink-0" />
                          ) : (
                            <Briefcase className="h-4 w-4 text-[var(--accent-text)] shrink-0" />
                          )}
                          <span className={isLocation ? 'text-[var(--ink)]' : 'text-[var(--accent-text)] font-semibold'}>
                            {trimmed}
                          </span>
                        </span>
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Subtle Animated Healthcare Data Pipeline Card (hidden on phone to avoid duplicating About flow) */}
            <div className="animate-hero-enter animate-hero-delay-2 order-4 hidden min-w-0 md:flex lg:order-none lg:col-span-5">
              <div
                onMouseEnter={() => setPipelinePaused(true)}
                onMouseLeave={() => setPipelinePaused(false)}
                className="flex w-full flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 xl:p-6"
              >
                <div className="border-b border-[var(--line)] pb-2.5 xl:pb-3.5">
                  <p className="text-[15px] font-semibold text-[var(--accent-text)] md:text-base xl:text-lg">
                    Production Architecture I Built
                  </p>
                  <h2 className="mt-0.5 font-display text-base font-semibold leading-snug text-[var(--ink)] md:text-lg xl:text-[1.25rem]">
                    Healthcare Scheduling Data Pipeline
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-[var(--ink-secondary)] xl:text-sm">
                    Shipped at Yosicare · <span className="font-mono tabular-nums">2024–2026</span>
                  </p>
                </div>

                <div className="mt-3 flex flex-col xl:mt-4">
                  {portfolio.pipelineStages.map((stage, idx) => {
                    const isActive = idx === activePipelineIndex;
                    return (
                      <div key={stage.id} className="relative">
                        <button
                          type="button"
                          onClick={() => setActivePipelineIndex(idx)}
                          aria-pressed={isActive}
                          className={`flex w-full items-start justify-between gap-3 rounded-lg border px-3 py-2 text-left transition-all duration-300 xl:px-3.5 xl:py-3 ${
                            isActive
                              ? 'border-[var(--accent)] bg-[var(--surface-subtle)] translate-x-1'
                              : 'border-[var(--line)] bg-[var(--canvas)] hover:border-[var(--line-strong)]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p
                              className={`font-mono text-[11px] font-medium leading-tight tabular-nums transition-colors duration-300 xl:text-[13px] ${
                                isActive ? 'text-[var(--accent-text)]' : 'text-[var(--ink-muted)]'
                              }`}
                            >
                              {stage.step} · {stage.label}
                            </p>
                            <p className="mt-0.5 text-[13px] font-medium leading-snug text-[var(--ink)] xl:text-[15px]">
                              {stage.detail}
                            </p>
                          </div>
                        </button>
                        {idx < portfolio.pipelineStages.length - 1 && (
                          <div className="flex justify-center py-0.5" aria-hidden="true">
                            <ArrowDown
                              className={`h-3.5 w-3.5 transition-colors duration-300 ${
                                idx === activePipelineIndex
                                  ? 'text-[var(--accent-text)] animate-connector-flow'
                                  : 'text-[var(--ink-muted)] opacity-50'
                              }`}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Real Metrics Row (2x2 on phone; 1x4 untruncated on iPad; unchanged on laptop) */}
          <div className="animate-hero-enter animate-hero-delay-4 order-3 mt-1 grid grid-cols-2 gap-x-5 gap-y-4 overflow-visible border-t border-[var(--line)] pt-4 pb-1 md:grid-cols-4 md:gap-x-6 md:pt-5 lg:order-none lg:mt-0 lg:gap-x-10 lg:pb-0 lg:pt-5 xl:pt-6">
            {portfolio.metrics.map((metric) => (
              <div
                key={metric.id}
                className="min-w-0 overflow-visible transition-transform duration-200 hover:-translate-y-0.5"
              >
                <p className="font-mono text-2xl font-medium leading-none tabular-nums text-[var(--ink)] md:text-[1.75rem] xl:text-[2rem]">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold leading-tight text-[var(--ink)] lg:truncate xl:mt-2 xl:text-[15px]">
                  {metric.label}
                </p>
                <p className="mt-0.5 text-xs leading-tight text-[var(--ink-muted)] lg:truncate xl:mt-1 xl:text-sm">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 01. About & System Architecture */}
        <section
          id="about"
          className="page-section page-section-about border-t border-[var(--line)] pt-5 pb-10 font-['Inter',system-ui,sans-serif] md:py-14 lg:py-3"
        >
          <Reveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-5">
                <p className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-text)] 2xl:text-[15px]">
                  01. About
                </p>
                <h2 className="mt-1.5 font-['Inter',system-ui,sans-serif] text-2xl font-bold leading-tight tracking-tight text-[var(--ink)] lg:text-[1.65rem] xl:text-[1.85rem] 2xl:text-[2rem]">
                  {portfolio.profile.aboutHeading}
                </h2>

                {/* Impact Row: 3 chips on phone, all 4 on iPad & laptop */}
                <div className="mt-4 flex flex-wrap gap-2.5 2xl:mt-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--ink)] dark:text-zinc-100 xl:text-sm">
                    <TrendingDown className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                    ~1,000 fewer API calls per month
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--ink)] dark:text-zinc-100 xl:text-sm">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                    Encrypted patient data
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--ink)] dark:text-zinc-100 xl:text-sm">
                    <Cloud className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                    Serverless on AWS
                  </span>
                  <span className="hidden items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--ink)] dark:text-zinc-100 md:inline-flex xl:text-sm">
                    <Sparkles className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                    AI-assisted UI/UX
                  </span>
                </div>
              </div>

              <div className="space-y-3.5 lg:col-span-7 2xl:space-y-4">
                {portfolio.profile.aboutParagraphs.map((paragraph, idx) => (
                  <p
                    key={paragraph}
                    className={`text-base leading-relaxed text-[var(--ink-secondary)] dark:text-zinc-200 lg:text-[15.5px] xl:text-base 2xl:text-[17px] ${
                      idx > 0 && !aboutExpanded ? 'line-clamp-3 md:line-clamp-none' : ''
                    }`}
                  >
                    {paragraph.replace(/Athena Telehealth/gi, 'external telehealth')}
                  </p>
                ))}
                {portfolio.profile.aboutParagraphs.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setAboutExpanded((prev) => !prev)}
                    aria-expanded={aboutExpanded}
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent-text)] hover:underline md:hidden"
                  >
                    {aboutExpanded ? 'Show less' : 'Read more'}
                  </button>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div id="architecture" className="scroll-mt-4">
              <ArchitectureBlueprint />
            </div>
          </Reveal>
        </section>

        {/* 02. Experience */}
        <section
          id="experience"
          className="page-section page-section-experience border-t border-[var(--line)] pt-5 pb-10 md:py-14 lg:py-2 xl:py-3"
        >
          <Reveal>
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-text)] 2xl:text-[15px]">
                  02. Experience
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] lg:text-[1.85rem] xl:text-[2.1rem]">
                  Professional experience
                </h2>
              </div>
              <p className="max-w-md text-base leading-relaxed text-[var(--ink-secondary)] dark:text-zinc-300 md:-translate-y-0.5 md:text-sm xl:text-[15px]">
                End-to-end ownership across EMR integrations, reporting automation, and L2 support.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-4 divide-y divide-[var(--line)] border-t border-b border-[var(--line)] lg:mt-0">
              {portfolio.experience.map((item) => {
                const isExpExpanded = Boolean(expandedExperience[item.id]);
                const hasMoreHighlights = item.highlights.length > 3;

                return (
                  <article
                    key={item.id}
                    className="grid grid-cols-1 gap-4 py-5 lg:grid-cols-12 lg:gap-6 lg:py-4 xl:gap-8 xl:py-5 2xl:py-6"
                  >
                    <div className="lg:col-span-3">
                      <p className="font-mono text-sm font-medium tabular-nums text-[var(--accent-text)] xl:text-[15px]">
                        {item.period}
                      </p>
                      <p className="mt-1 text-base font-semibold text-[var(--ink)] xl:text-[17px]">
                        {item.company}
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--ink-muted)] dark:text-zinc-400">
                        {item.location}
                      </p>

                      {item.stack.length > 0 && (
                        <div className="no-scrollbar mt-3 flex flex-nowrap gap-1.5 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0 xl:mt-3.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="shrink-0 whitespace-nowrap rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--ink)] dark:text-zinc-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-9">
                      <h3 className="font-display text-xl font-semibold leading-tight text-[var(--ink)] xl:text-[1.35rem] 2xl:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-1.5 max-w-4xl text-base leading-snug text-[var(--ink-secondary)] dark:text-zinc-200 md:text-sm xl:mt-2 xl:text-[15px] xl:leading-snug 2xl:text-base 2xl:leading-relaxed">
                        {item.summary}
                      </p>
                      <ul className="mt-2.5 space-y-2 md:space-y-1.5 xl:mt-3 xl:space-y-2 2xl:mt-3.5 2xl:space-y-2.5">
                        {item.highlights.map((highlight, idx) => (
                          <li
                            key={highlight}
                            className={`relative pl-4 text-base leading-relaxed text-[var(--ink-secondary)] dark:text-zinc-200 md:text-sm md:leading-snug lg:text-[13.5px] xl:text-[14.5px] xl:leading-snug 2xl:text-[15.5px] 2xl:leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[0.6rem] md:before:top-[0.48rem] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--accent-text)] ${
                              idx >= 3 && !isExpExpanded ? 'hidden md:list-item' : ''
                            }`}
                          >
                            {highlight}
                          </li>
                        ))}
                      </ul>
                      {hasMoreHighlights && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedExperience((prev) => ({
                              ...prev,
                              [item.id]: !prev[item.id],
                            }))
                          }
                          aria-expanded={isExpExpanded}
                          className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent-text)] hover:underline md:hidden"
                        >
                          {isExpExpanded
                            ? 'Show less'
                            : `Show all (${item.highlights.length})`}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </section>

        {/* 03. Projects */}
        <section
          id="projects"
          className="page-section page-section-projects border-t border-[var(--line)] pt-5 pb-10 md:py-14 lg:justify-start lg:gap-4 lg:pt-4 lg:pb-4 xl:gap-5 xl:pt-5 xl:pb-5 2xl:pt-6"
        >
          <Reveal crisp repeat>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-text)] 2xl:text-[15px]">
                  03. Projects
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] lg:text-[1.85rem] xl:text-[2.1rem]">
                  Key backend &amp; integration projects
                </h2>
              </div>

              <div className="relative w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1.5 md:w-auto md:overflow-visible md:self-start lg:self-auto lg:-translate-y-0.5">
                {canScrollFiltersLeft && (
                  <button
                    type="button"
                    aria-label="Scroll filters left"
                    onClick={() => {
                      filtersPausedUntilRef.current = performance.now() + 2800;
                      projectFiltersRef.current?.scrollBy({ left: -160, behavior: 'smooth' });
                    }}
                    className="absolute inset-x-auto top-1.5 bottom-3.5 left-0 z-10 flex w-8 items-center justify-start bg-gradient-to-r from-[var(--surface)] via-[var(--surface)]/95 to-transparent pl-1 text-[var(--accent-text)] md:hidden"
                  >
                    <ChevronLeft className="h-4 w-4 shrink-0" />
                  </button>
                )}

                <div
                  ref={projectFiltersRef}
                  role="group"
                  aria-label="Filter projects by category"
                  onScroll={syncFilterProgress}
                  className="no-scrollbar flex flex-nowrap items-center gap-1 overflow-x-auto md:flex-wrap md:gap-1.5 md:overflow-visible"
                >
                  {PROJECT_FILTERS.map((filter) => {
                    const active = activeFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        aria-pressed={active}
                        onClick={(e) => {
                          filtersPausedUntilRef.current = performance.now() + 3000;
                          setActiveFilter(filter);
                          if (window.innerWidth < 768) {
                            e.currentTarget.scrollIntoView({
                              behavior: 'smooth',
                              inline: 'nearest',
                              block: 'nearest',
                            });
                          }
                        }}
                        className={`inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors sm:px-3.5 sm:text-sm md:min-h-11 md:px-4 md:text-sm lg:min-h-[42px] lg:px-4 lg:py-2 xl:px-4.5 ${
                          active
                            ? 'bg-[var(--accent)] text-white shadow-sm'
                            : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {filter}
                      </button>
                    );
                  })}
                </div>

                {/* Sleek custom animated scroll progress bar (phone only; hides chunky OS arrows) */}
                <div
                  ref={filterTrackRef}
                  aria-hidden="true"
                  className="relative mt-1.5 h-[3px] w-full overflow-hidden rounded-full bg-[var(--surface-subtle)] md:hidden"
                >
                  <div
                    ref={filterThumbRef}
                    className="h-full w-2/3 rounded-full bg-[var(--accent-text)]/70 will-change-transform"
                  />
                </div>

                {canScrollFiltersRight && (
                  <button
                    type="button"
                    aria-label="Scroll filters right"
                    onClick={() => {
                      filtersPausedUntilRef.current = performance.now() + 2800;
                      projectFiltersRef.current?.scrollBy({ left: 180, behavior: 'smooth' });
                    }}
                    className="absolute inset-x-auto top-1.5 bottom-3.5 right-0 z-10 flex w-8 items-center justify-end bg-gradient-to-l from-[var(--surface)] via-[var(--surface)]/95 to-transparent pr-1 text-[var(--accent-text)] md:hidden"
                  >
                    <ChevronRight className="h-4 w-4 shrink-0" />
                  </button>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80} crisp repeat className="lg:flex lg:flex-1 lg:flex-col lg:justify-center">
            <div className="mt-5 lg:mt-0">
              <ProjectsShowcase
                projects={filteredProjects}
                allProjectsCount={portfolio.projects.length}
                activeFilter={activeFilter}
                advanceRequest={projectAdvanceRequest}
                onResetFilter={() => setActiveFilter('All')}
                onOpenModal={setSelectedProject}
              />
            </div>
          </Reveal>
        </section>

        {/* 04. Skills */}
        <section
          id="skills"
          className="page-section page-section-skills border-t border-[var(--line)] pt-5 pb-10 md:py-14 lg:py-2 xl:py-3"
        >
          <Reveal crisp repeat>
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-text)] 2xl:text-[15px]">
                  04. Skills
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] lg:text-[1.85rem] xl:text-[2.1rem]">
                  Technical skills &amp; tools
                </h2>
              </div>
              <p className="max-w-md text-base leading-snug text-[var(--ink-secondary)] dark:text-zinc-300 md:text-right md:text-sm xl:text-[15px]">
                Production stack across healthcare integrations, serverless AWS pipelines, and
                relational databases.
              </p>
            </div>
          </Reveal>

          {/* Phone (<768px): Full-page skills view with category rows + domain highlights */}
          <div className="my-auto flex flex-col gap-4 py-4 md:hidden">
            <div className="divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--surface)]">
              {portfolio.skills.map((group) => {
                const shortLabels: Record<string, string> = {
                  'sk-languages': 'Languages',
                  'sk-backend': 'Backend',
                  'sk-cloud': 'Cloud',
                  'sk-databases': 'Databases',
                  'sk-tools': 'Tools',
                };
                return (
                  <div key={group.id} className="flex items-start gap-3 px-4 py-3.5">
                    <p className="w-[82px] shrink-0 pt-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent-text)]">
                      {shortLabels[group.id] ?? group.title}
                    </p>
                    <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-[var(--line)] bg-[var(--canvas)] px-2.5 py-1 text-xs font-medium text-[var(--ink)] dark:text-zinc-100"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--surface)]">
              <div className="px-4 py-3">
                <p className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                  EMR &amp; Clinical Data
                </p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
                  Athena, Cerner, ModMed, UrgentIQ · HL7 / SIU / ADT feeds
                </p>
              </div>
              <div className="px-4 py-3">
                <p className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                  Scheduling &amp; Sync
                </p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
                  Reserve with Google, Microsoft Graph API, Outlook sync
                </p>
              </div>
              <div className="px-4 py-3">
                <p className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                  Reliability &amp; Support
                </p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
                  L2 SQL diagnostics, CloudWatch monitoring, Node.js automation
                </p>
              </div>
            </div>
          </div>

          {/* iPad (768–1023px): 2 columns of compact rows */}
          <div className="mt-5 hidden grid-cols-2 gap-4 md:grid lg:hidden">
            {portfolio.skills.map((group, index) => (
              <div
                key={group.id}
                className={`flex flex-col gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 ${
                  index === portfolio.skills.length - 1 && portfolio.skills.length % 2 === 1
                    ? 'md:col-span-2'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)] dark:text-zinc-400">
                    {group.items.length} skills
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[var(--line)] bg-[var(--canvas)] px-2.5 py-1 text-xs font-medium text-[var(--ink)] dark:text-zinc-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Laptop (1024px+): Exact original 5-column cards */}
          <div className="mt-5 hidden lg:mt-0 lg:grid lg:grid-cols-5 lg:items-stretch xl:gap-4">
            {portfolio.skills.map((group, index) => {
              const domainTags: Record<string, string[]> = {
                'sk-languages': ['Web & Scripting', 'Queries'],
                'sk-backend': ['REST', 'HL7 / SIU / ADT'],
                'sk-cloud': ['Serverless', 'Event-Driven'],
                'sk-databases': ['Encryption', 'Reporting SQL'],
                'sk-tools': ['Graph API', 'Git & Triage'],
              };
              const cardRoles: Record<string, string> = {
                'sk-languages': 'Core Scripting & Querying',
                'sk-backend': 'APIs & Data Pipelines',
                'sk-cloud': 'Serverless Infrastructure',
                'sk-databases': 'Encrypted Data Storage',
                'sk-tools': 'QA, Source Control & Ops',
              };
              const itemContexts: Record<string, string> = {
                JavaScript: 'Node / ES6',
                PHP: 'Legacy Sync',
                SQL: 'Reports',
                HTML: 'Markup',
                CSS: 'Layouts',
                'Node.js': 'Runtime',
                'Express.js': 'Services',
                'REST APIs': 'Integrations',
                'AWS Lambda': 'Functions',
                S3: 'File Events',
                'API Gateway': 'Auth Routes',
                CloudWatch: 'Logs / Alerts',
                MySQL: 'Primary DB',
                PostgreSQL: 'Relational',
                Postman: 'API QA',
                GitHub: 'Repos',
                Bitbucket: 'CI / Git',
                DBeaver: 'SQL Triage',
                Excel: 'Client Exports',
              };
              const tags = domainTags[group.id] ?? [];
              const roleSubtitle = cardRoles[group.id];

              return (
                <Reveal key={group.id} delayMs={index * 60} crisp repeat className="h-full">
                  <div className="flex h-full flex-col rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 transition-colors duration-200 hover:border-[var(--line-strong)] xl:p-4 2xl:p-5">
                    <div className="border-b border-[var(--line)] pb-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-sm font-medium tabular-nums text-[var(--accent-text)]">
                          0{index + 1}
                        </p>
                        <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)] dark:text-zinc-400">
                          {group.items.length} skills
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-lg font-semibold text-[var(--ink)]">
                        {group.title}
                      </h3>
                      {roleSubtitle && (
                        <p className="mt-0.5 text-xs text-[var(--ink-muted)] dark:text-zinc-400">
                          {roleSubtitle}
                        </p>
                      )}
                    </div>

                    <ul className="mt-1 flex-1 divide-y divide-[var(--line)]">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-center justify-between gap-2 py-2.5 text-[15px] font-medium text-[var(--ink)] dark:text-zinc-100 2xl:text-base"
                        >
                          <span>{skill}</span>
                          {itemContexts[skill] && (
                            <span className="font-mono text-[11px] font-normal text-[var(--ink-muted)] dark:text-zinc-400">
                              {itemContexts[skill]}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>

                    {tags.length > 0 && (
                      <div className="mt-auto flex flex-wrap gap-1.5 border-t border-[var(--line)] pt-3">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[var(--line)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-xs leading-none text-[var(--ink-secondary)] dark:text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delayMs={300} crisp repeat>
            <div className="mt-4 hidden gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-3.5 md:grid md:grid-cols-2 md:gap-6 md:px-6 lg:mt-0 lg:grid-cols-3 lg:gap-8 xl:py-4">
              <div>
                <p className="font-mono text-sm font-semibold text-[var(--accent-text)]">
                  EMR &amp; Clinical Data
                </p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
                  Athena, Cerner, ModMed, UrgentIQ · HL7 / SIU / ADT feeds
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-3 md:border-t-0 md:border-l md:pl-6 md:pt-0 lg:pl-8">
                <p className="font-mono text-sm font-semibold text-[var(--accent-text)]">
                  Scheduling &amp; Sync
                </p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
                  Reserve with Google, Microsoft Graph API, Outlook sync
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-3 md:col-span-2 lg:col-span-1 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                <p className="font-mono text-sm font-semibold text-[var(--accent-text)]">
                  Reliability &amp; Support
                </p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
                  L2 SQL diagnostics, CloudWatch monitoring, Node.js automation
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 05. Appreciation */}
        <section
          id="appreciation"
          className="page-section page-section-appreciation border-t border-[var(--line)] pt-5 pb-10 md:py-14 lg:py-2 xl:py-3"
        >
          <Reveal crisp repeat>
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-text)] 2xl:text-[15px]">
                  05. Appreciation
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] lg:text-[1.85rem] xl:text-[2.1rem]">
                  Recognition from leadership &amp; teammates
                </h2>
              </div>
              <p className="max-w-md text-base leading-snug text-[var(--ink-secondary)] dark:text-zinc-300 md:text-right md:text-sm xl:text-base">
                Direct recognition across executive leadership, product ownership, and L1 client
                support.
              </p>
            </div>
          </Reveal>

          {/* Phone (<768px): Accordion anchored directly under heading with no gap when collapsed */}
          <div className="mt-5 md:hidden">
            <AppreciationShowcase items={portfolio.appreciations} />
          </div>

          {/* iPad & Laptop (>=768px): Unchanged grid layout */}
          <div className="hidden md:block">
            <div className="mt-5 grid grid-cols-2 gap-5 lg:mt-0 lg:grid-cols-3 xl:gap-6">
              {portfolio.appreciations.map((item, index) => {
                const recognitionTags = [
                  '75% reporting continuity · 1-week ramp',
                  'Daily & weekend inventory uploads · 2+ months',
                  '700+ line custom retention script',
                ];
                return (
                  <Reveal
                    key={item.id}
                    delayMs={index * 60}
                    crisp
                    repeat
                    className={`h-full ${
                      index === portfolio.appreciations.length - 1 &&
                      portfolio.appreciations.length % 2 === 1
                        ? 'md:col-span-2 lg:col-span-1'
                        : ''
                    }`}
                  >
                    <article className="flex h-full flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--line-strong)] xl:p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-mono text-[13px] font-semibold text-[var(--accent-text)] xl:text-sm">
                            0{index + 1} · {item.context}
                          </p>
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                            <Award className="h-4 w-4" />
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[var(--ink)] xl:text-[1.35rem]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ink-secondary)] dark:text-zinc-200 xl:text-base">
                          “{item.quote}”
                        </p>
                      </div>
                      <footer className="mt-5 border-t border-[var(--line)] pt-3.5">
                        <p className="text-[15px] font-semibold text-[var(--ink)]">
                          {item.recognizedBy}
                        </p>
                        {recognitionTags[index] && (
                          <p className="mt-1 font-mono text-[13px] text-[var(--ink-muted)] dark:text-zinc-400">
                            {recognitionTags[index]}
                          </p>
                        )}
                      </footer>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal delayMs={180} crisp repeat>
            <div className="mt-5 hidden gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-4 md:grid md:grid-cols-2 md:gap-6 md:px-6 lg:mt-0 lg:grid-cols-3 lg:gap-8">
              <div>
                <p className="font-mono text-2xl font-semibold tabular-nums text-[var(--accent-text)] xl:text-[1.7rem]">
                  75%
                </p>
                <p className="mt-1 text-base font-semibold text-[var(--ink)]">
                  Reporting Continuity in 1 Week
                </p>
                <p className="mt-0.5 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
                  Reverse-engineered undocumented SQL logic after a teammate departure.
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-3 md:border-t-0 md:border-l md:pl-6 md:pt-0 lg:pl-8">
                <p className="font-mono text-2xl font-semibold tabular-nums text-[var(--accent-text)] xl:text-[1.7rem]">
                  60+ Days
                </p>
                <p className="mt-1 text-base font-semibold text-[var(--ink)]">
                  Daily Feed Validation
                </p>
                <p className="mt-0.5 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
                  Uploaded inventory feeds every day, weekends included, through Google review.
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-3 md:col-span-2 lg:col-span-1 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                <p className="font-mono text-2xl font-semibold tabular-nums text-[var(--accent-text)] xl:text-[1.7rem]">
                  700+ Lines
                </p>
                <p className="mt-1 text-base font-semibold text-[var(--ink)]">
                  Custom Client Retention Script
                </p>
                <p className="mt-0.5 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
                  Delivered exact-format reporting automation that retained an at-risk client.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 06. Education & Certifications */}
        <section
          id="education"
          className="page-section page-section-education border-t border-[var(--line)] pt-5 pb-10 md:py-14 lg:py-2 xl:py-3"
        >
          <Reveal crisp repeat>
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-text)] 2xl:text-[15px]">
                  06. Education &amp; Certifications
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] lg:text-[1.85rem] xl:text-[2.1rem]">
                  Education &amp; certifications
                </h2>
              </div>
              <p className="max-w-md text-base leading-snug text-[var(--ink-secondary)] dark:text-zinc-300 md:text-right md:text-sm xl:text-base">
                Computer applications degrees paired with full-stack Java and responsive frontend
                engineering credentials.
              </p>
            </div>
          </Reveal>

          {/* Phone (<768px): Degrees and certifications with clean breathing room */}
          <div className="mt-5 flex flex-col gap-5 md:hidden">
            <div className="divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--surface)]">
              {portfolio.education.map((entry) => (
                <div key={entry.id} className="flex items-start justify-between gap-3 px-4 py-4">
                  <div className="min-w-0">
                    <p className="font-display text-base font-semibold leading-snug text-[var(--ink)]">
                      {entry.degree}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
                      {entry.institution}
                    </p>
                  </div>
                  <p className="shrink-0 whitespace-nowrap pt-0.5 font-mono text-xs font-semibold tabular-nums text-[var(--accent-text)]">
                    {entry.period}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <div className="mb-2.5 flex items-center justify-between gap-3">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                  Certifications &amp; Training
                </h3>
                <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)] dark:text-zinc-400">
                  {portfolio.certifications.length} credentials
                </span>
              </div>
              <div className="divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--surface)]">
                {portfolio.certifications.map((cert) => {
                  const hasLink = Boolean(cert.url && cert.url.trim().length > 0);
                  const rowContent = (
                    <>
                      <div className="flex min-w-0 items-center gap-2.5">
                        <BadgeCheck className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                        <span className="truncate font-display text-base font-medium text-[var(--ink)]">
                          {cert.title}
                        </span>
                      </div>
                      {hasLink && (
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                      )}
                    </>
                  );
                  return hasLink ? (
                    <a
                      key={cert.id}
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-12 items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--surface-subtle)]"
                    >
                      {rowContent}
                    </a>
                  ) : (
                    <div
                      key={cert.id}
                      className="flex min-h-12 items-center justify-between gap-3 px-4 py-3.5"
                    >
                      {rowContent}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* iPad & Laptop (>=768px): Full 2-column degree cards */}
          <div className="mt-5 hidden grid-cols-1 gap-5 md:grid md:grid-cols-2 lg:mt-0 xl:gap-6">
            {portfolio.education.map((entry, index) => {
              const focusTags =
                index === 0
                  ? ['Postgraduate Degree', 'Databases & Systems', 'Software Engineering']
                  : ['Undergraduate Degree', 'Programming Basics', 'SQL & Web Fundamentals'];
              return (
                <Reveal key={entry.id} delayMs={index * 60} crisp repeat className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--line-strong)] xl:p-5 2xl:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-text)]">
                          0{index + 1} · {entry.period}
                        </p>
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                          <GraduationCap className="h-4 w-4" />
                        </span>
                      </div>
                      <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[var(--ink)] xl:text-[1.35rem]">
                        {entry.degree}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--ink-secondary)] dark:text-zinc-200 xl:text-base">
                        {entry.institution}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--line)] pt-3.5">
                      {focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--line)] bg-[var(--surface-subtle)] px-3 py-1.5 font-mono text-[13px] leading-none text-[var(--ink-secondary)] dark:text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-5 hidden md:block lg:mt-0">
            <Reveal delayMs={120} crisp repeat>
              <div className="mb-2.5 flex items-center justify-between gap-3 md:mb-3">
                <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                  Certifications &amp; Training
                </h3>
                <span className="font-mono text-[13px] tabular-nums text-[var(--ink-muted)] dark:text-zinc-400">
                  {portfolio.certifications.length} credentials
                </span>
              </div>
            </Reveal>

            {/* iPad & Laptop (>=768px): Full certification cards */}
            <div className="hidden grid-cols-2 gap-4 md:grid xl:gap-6">
              {portfolio.certifications.map((cert, index) => {
                const hasLink = Boolean(cert.url && cert.url.trim().length > 0);
                const fallbackDetails =
                  index === 0
                    ? 'Spring Boot, REST services & relational persistence'
                    : 'Semantic HTML, modern CSS grids & cross-device layouts';

                return (
                  <Reveal key={cert.id} delayMs={180 + index * 60} crisp repeat className="h-full">
                    {hasLink ? (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex h-full items-center justify-between gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                            <BadgeCheck className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                              {cert.issuer || 'Certification'}
                            </p>
                            <p className="mt-0.5 font-display text-lg font-semibold text-[var(--ink)] xl:text-[1.2rem]">
                              {cert.title}
                            </p>
                            <p className="mt-1 text-sm font-medium text-[var(--accent-text)]">
                              View verified certificate
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent-text)]" />
                      </a>
                    ) : (
                      <div className="flex h-full items-center justify-between gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-4 transition-colors duration-200 hover:border-[var(--line-strong)]">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                            <BadgeCheck className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                              {cert.issuer || 'Certification'}
                            </p>
                            <p className="mt-0.5 font-display text-lg font-semibold text-[var(--ink)] xl:text-[1.2rem]">
                              {cert.title}
                            </p>
                            <p className="mt-1 text-sm text-[var(--ink-secondary)] dark:text-zinc-300">
                              {fallbackDetails}
                            </p>
                          </div>
                        </div>
                        <span className="hidden rounded-md border border-[var(--line)] bg-[var(--surface-subtle)] px-3 py-1 font-mono text-xs text-[var(--ink-muted)] dark:text-zinc-300 sm:inline-flex shrink-0">
                          Completed
                        </span>
                      </div>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal delayMs={300} crisp repeat>
            <div className="mt-5 hidden gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-3.5 md:grid md:grid-cols-2 md:gap-6 md:px-6 lg:mt-0 lg:grid-cols-3 lg:gap-8 xl:py-4">
              <div>
                <p className="font-mono text-base font-semibold text-[var(--accent-text)]">
                  5 Years Academic Study
                </p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300 xl:text-[15px]">
                  BCA + MCA coursework across algorithms, DBMS, and software engineering.
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-3 md:border-t-0 md:border-l md:pl-6 md:pt-0 lg:pl-8">
                <p className="font-mono text-base font-semibold text-[var(--accent-text)]">
                  Full-Stack Engineering
                </p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300 xl:text-[15px]">
                  Java Spring Boot, Node.js APIs, and relational MySQL schema design.
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-3 md:col-span-2 lg:col-span-1 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                <p className="font-mono text-base font-semibold text-[var(--accent-text)]">
                  Responsive UI Craft
                </p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300 xl:text-[15px]">
                  Clean layout structure, accessible typography, and multi-device polish.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Compact closing footer on main portfolio page linking to standalone Contact page */}
        <footer className="border-t border-[var(--line)] bg-[var(--canvas)] py-6 pb-[max(5rem,calc(env(safe-area-inset-bottom)+4rem))] lg:py-5 lg:pb-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="text-sm text-[var(--ink-muted)] dark:text-zinc-400">
              <p className="font-medium text-[var(--ink)]">
                {portfolio.profile.name} · Backend Developer
              </p>
              <p className="mt-0.5">© {new Date().getFullYear()} {portfolio.profile.name}</p>
            </div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('#contact');
              }}
              className="btn-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold text-white whitespace-nowrap"
            >
              <span>Get in touch</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </footer>
        </>
        )}

        {/* Standalone Contact Page (#contact) — enriched compact layout on phone & iPad (<1024px); original 12-col layout on laptop (1024px+) */}
        {isContactPage && (
        <section
          id="contact"
          className="page-section page-section-contact animate-panel-fade flex flex-1 flex-col pt-4 pb-8 md:pt-6 md:pb-10 lg:justify-between lg:pt-3 lg:pb-0 xl:pt-4"
        >
          {/* Phone & iPad enriched Contact (<1024px) */}
          <div className="flex flex-1 flex-col gap-4 lg:hidden">
            <button
              type="button"
              onClick={() => handleNavigate('#top')}
              className="inline-flex min-h-11 w-fit items-center gap-1.5 rounded-lg text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-text)] dark:text-zinc-300"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>Back to portfolio</span>
            </button>

            {/* 1. Heading block + 2-line intro */}
            <div className="max-w-xl">
              <p className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-text)]">
                07. Contact
              </p>
              <h1 className="mt-1 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] md:text-4xl">
                Get in touch
              </h1>
              <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)] dark:text-zinc-300">
                Happy to connect about backend architecture, healthcare EMR integrations and serverless automation.
              </p>
            </div>

            {/* 2. Main card with subtle blue accent glow */}
            <Reveal delayMs={60} crisp repeat>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-2xl bg-[var(--accent)]/15 blur-xl dark:bg-[#3B82F6]/20"
                />
                <div className="relative rounded-2xl border border-[var(--accent-border)] bg-[var(--surface)] p-5 md:p-6">
                  {(() => {
                    const encodedEmail = encodeURIComponent(portfolio.profile.email);
                    const gmailWebComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedEmail}`;
                    const isAndroid =
                      typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);
                    const emailMeHref = isAndroid
                      ? `intent:${portfolio.profile.email}#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(gmailWebComposeUrl)};end`
                      : gmailWebComposeUrl;

                    return (
                      <a
                        href={emailMeHref}
                        target={isAndroid ? undefined : '_blank'}
                        rel={isAndroid ? undefined : 'noreferrer'}
                        className="btn-primary flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl px-5 text-base font-semibold text-white"
                      >
                        <Mail className="h-5 w-5 shrink-0" />
                        <span>Email me</span>
                      </a>
                    );
                  })()}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                    <span className="min-w-0 font-mono text-base font-medium break-all text-[var(--ink)] dark:text-zinc-100">
                      {portfolio.profile.email}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="btn-secondary inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-base font-medium whitespace-nowrap"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-4 w-4 text-[var(--accent-text)]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <p
                    aria-live="polite"
                    className={`mt-2 text-sm font-medium text-[var(--accent-text)] transition-opacity ${
                      copiedEmail ? 'opacity-100' : 'sr-only opacity-0'
                    }`}
                  >
                    {copiedEmail ? 'Email address copied to clipboard.' : ''}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* 3. Large tappable tiles (2x2 on phone, 4-col row on iPad) */}
            <Reveal delayMs={110} crisp repeat>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                {portfolio.profile.linkedinUrl?.trim() && (
                  <a
                    href={portfolio.profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-[68px] flex-col justify-between gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)]"
                  >
                    <LinkedInIcon className="h-5 w-5 shrink-0" />
                    <div>
                      <p className="text-base font-semibold leading-tight text-[var(--ink)]">
                        LinkedIn
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--ink-muted)] dark:text-zinc-400">
                        Connect
                      </p>
                    </div>
                  </a>
                )}

                {portfolio.profile.githubUrl?.trim() && (
                  <a
                    href={portfolio.profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-[68px] flex-col justify-between gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)]"
                  >
                    <GitHubBadgeIcon className="h-5 w-5 shrink-0" />
                    <div>
                      <p className="text-base font-semibold leading-tight text-[var(--ink)]">
                        GitHub
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--ink-muted)] dark:text-zinc-400">
                        Code
                      </p>
                    </div>
                  </a>
                )}

                {portfolio.profile.resumeUrl?.trim() ? (
                  <a
                    href={portfolio.profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-[68px] flex-col justify-between gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)]"
                  >
                    <ResumeBadgeIcon className="h-5 w-5 shrink-0" />
                    <div>
                      <p className="text-base font-semibold leading-tight text-[var(--ink)]">
                        Resume
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--ink-muted)] dark:text-zinc-400">
                        Download
                      </p>
                    </div>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="flex min-h-[68px] flex-col items-start justify-between gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 text-left transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)]"
                  >
                    <ResumeBadgeIcon className="h-5 w-5 shrink-0" />
                    <div>
                      <p className="text-base font-semibold leading-tight text-[var(--ink)]">
                        Resume
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--ink-muted)] dark:text-zinc-400">
                        Download
                      </p>
                    </div>
                  </button>
                )}

                {portfolio.profile.location?.trim() && (
                  <div className="flex min-h-[68px] flex-col justify-between gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                      <MapPin className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-base font-semibold leading-tight text-[var(--ink)]">
                        {portfolio.profile.location.split('·')[0].trim()}
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--ink-muted)] dark:text-zinc-400">
                        Location
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>

            {/* 5. Compact single-line footer (no Scroll to top button) */}
            <footer className="mt-4 border-t border-[var(--line)] pt-5">
              <p className="text-base text-[var(--ink-muted)] dark:text-zinc-400">
                <span className="font-medium text-[var(--ink)]">
                  Sridhar K · Backend Developer
                </span>{' '}
                · © {new Date().getFullYear()}
              </p>
            </footer>
          </div>

          {/* Laptop Contact (1024px+ — original 12-col layout preserved on standalone page) */}
          <div className="hidden flex-1 flex-col justify-between gap-4 pb-3 lg:flex xl:gap-5 xl:pb-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <button
                  type="button"
                  onClick={() => handleNavigate('#top')}
                  className="mb-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-text)] dark:text-zinc-300"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  <span>Back to portfolio</span>
                </button>
                <p className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-text)] 2xl:text-[15px]">
                  07. Contact
                </p>
                <h1 className="mt-1 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] lg:text-[1.85rem] xl:text-[2.1rem]">
                  Get in touch
                </h1>
              </div>
            </div>

            <Reveal delayMs={80} crisp repeat className="flex flex-1 flex-col">
              <div className="grid flex-1 grid-cols-12 items-stretch gap-7">
                <div className="col-span-5 flex flex-col justify-between gap-4">
                  <div className="flex flex-1 flex-col justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 xl:p-7">
                    <p className="font-mono text-sm font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                      Let&apos;s Connect
                    </p>
                    <p className="mt-3 text-[17px] leading-relaxed text-[var(--ink)] dark:text-zinc-100 xl:text-[19px] xl:leading-relaxed">
                      {portfolio.profile.availabilityNote}
                    </p>
                  </div>

                  <div className="space-y-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 xl:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-sm font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                        Direct Channels
                      </p>
                      <span className="font-mono text-xs text-[var(--ink-muted)] dark:text-zinc-400">
                        Fastest via email
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={`mailto:${portfolio.profile.email}`}
                        className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-[var(--ink)] transition-colors break-all hover:text-[var(--accent-text)] xl:text-base"
                      >
                        <EmailBadgeIcon className="h-5 w-5 shrink-0" />
                        {portfolio.profile.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="btn-secondary inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg px-4 py-1.5 text-[13px] font-medium whitespace-nowrap"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Email
                          </>
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 border-t border-[var(--line)] pt-4 text-sm">
                      <a
                        href={portfolio.profile.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--canvas)] px-3 py-2 font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] whitespace-nowrap"
                      >
                        <LinkedInIcon className="h-4 w-4 shrink-0" />
                        LinkedIn
                      </a>
                      <a
                        href={portfolio.profile.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--canvas)] px-3 py-2 font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] whitespace-nowrap"
                      >
                        <GitHubBadgeIcon className="h-4 w-4 shrink-0" />
                        GitHub
                      </a>
                      <button
                        type="button"
                        onClick={() => setResumeOpen(true)}
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--canvas)] px-3 py-2 font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] whitespace-nowrap"
                      >
                        <FileText className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                        Resume
                      </button>
                    </div>
                  </div>
                </div>

                <div className="col-span-7 flex flex-col">
                  <form
                    onSubmit={handleContactSubmit}
                    noValidate
                    className="flex flex-1 flex-col justify-between gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6 xl:p-7"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
                      <h3 className="font-display text-lg font-semibold text-[var(--ink)] xl:text-xl">
                        Send a direct email
                      </h3>
                      <span className="font-mono text-xs font-medium text-[var(--accent-text)] xl:text-[13px]">
                        Opens your email app
                      </span>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-sm font-medium text-[var(--ink-secondary)] dark:text-zinc-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Your name"
                        className="min-h-[46px] w-full rounded-md border border-[var(--line-strong)] bg-[var(--canvas)] px-4 py-2.5 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-1 flex-col">
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-sm font-medium text-[var(--ink-secondary)] dark:text-zinc-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your note here—clicking Send opens your email app directly to Sridhar without needing to enter your email address."
                        className="w-full flex-1 min-h-[120px] rounded-md border border-[var(--line-strong)] bg-[var(--canvas)] px-4 py-3 text-[15px] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p className="text-sm text-red-500" role="alert">
                        {formError}
                      </p>
                    )}

                    {submittedNote && (
                      <div
                        className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3 text-sm"
                        role="status"
                      >
                        <p className="leading-relaxed text-[var(--ink)] dark:text-zinc-100">
                          {submittedNote}
                        </p>
                        {lastDraft && (
                          <div className="mt-2.5 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={handleCopyDraft}
                              className="btn-secondary inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap"
                            >
                              {copiedDraft ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                                  Copied Message
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  Copy Message
                                </>
                              )}
                            </button>
                            <a
                              href={lastDraft.mailtoUrl}
                              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--accent-text)] hover:underline"
                            >
                              Open mail app again
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <button
                        type="submit"
                        className="btn-primary inline-flex min-h-[46px] items-center justify-center rounded-lg px-7 py-2.5 text-[15px] font-semibold whitespace-nowrap shrink-0"
                      >
                        Send Direct Email
                      </button>
                      <span className="text-[13px] text-[var(--ink-muted)] dark:text-zinc-400">
                        To: {portfolio.profile.email}
                      </span>
                    </div>
                  </form>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Quiet Footer docked at bottom of final Contact page (laptop 1024px+ unchanged) */}
          <footer className="hidden border-t border-[var(--line)] bg-[var(--canvas)] lg:block">
            <div className="flex flex-row items-center justify-between gap-3 py-3.5 xl:py-4">
              <div className="text-[13px] text-[var(--ink-muted)]">
                <p className="font-medium text-[var(--ink)]">
                  {portfolio.profile.name} · Backend Developer &amp; L2 Support
                </p>
                <p className="mt-0.5">
                  © {new Date().getFullYear()} {portfolio.profile.name}. All rights reserved.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[13px]">
                <button
                  type="button"
                  onClick={() => handleNavigate('#top')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft-strong)] px-4 py-1.5 text-[13px] font-semibold text-[var(--accent-text)] transition-all hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-white whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to portfolio
                </button>
              </div>
            </div>
          </footer>
        </section>
        )}
      </main>

      {/* Floating up arrow pinned at bottom-right on main portfolio page; adjusts automatically to avoid content collisions */}
      {!isContactPage && showFloatingTop && (
        <a
          ref={upBtnRef}
          href="#top"
          aria-label="Back to top"
          title="Back to top"
          className="no-print fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-[var(--ink)]/55 bg-transparent text-[var(--ink)] transition-[transform,opacity,border-color,color] duration-200 ease-out hover:border-[var(--accent)] hover:text-[var(--accent-text)] dark:border-white/80 dark:text-white dark:hover:border-[#60A5FA] dark:hover:text-[#93C5FD] md:right-6 md:bottom-6 md:h-11 md:w-11"
        >
          <ArrowUp className="h-5 w-5 stroke-[2.75] drop-shadow-[0_1px_3px_rgba(255,255,255,0.85)] dark:drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]" />
        </a>
      )}

      <ProjectModal project={selectedProject} onClose={handleCloseProjectModal} />
      <ResumeModal open={resumeOpen} data={portfolio} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
