import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Briefcase,
  Check,
  Cloud,
  Copy,
  FileText,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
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
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activePipelineIndex, setActivePipelineIndex] = useState(0);
  const [pipelinePaused, setPipelinePaused] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  // Contact form local state
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);
  const [lastDraft, setLastDraft] = useState<{ mailtoUrl: string; plainText: string } | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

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
    const sectionIds = [
      'hero',
      'about',
      'experience',
      'projects',
      'skills',
      'appreciation',
      'education',
      'contact',
    ];

    const updateActiveFromScroll = () => {
      const offset = 120;
      const scrollY = window.scrollY;
      let current = 'hero';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (scrollY + offset >= top) {
          current = id;
        }
      }

      setActiveSection(current);
      setShowFloatingTop(scrollY > 420 && current !== 'contact');
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
    };
  }, []);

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
      window.setTimeout(() => setCopiedEmail(false), 2200);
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

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[var(--canvas)] text-[var(--ink)]">
      <Header
        name={portfolio.profile.name}
        theme={theme}
        activeSection={activeSection}
        onToggleTheme={handleToggleTheme}
      />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10 lg:px-12">
        {/* Hero Section: Mobile executive priority (KPIs before architecture card); desktop 1024px+ exact single-screen fit */}
        <section id="hero" className="page-section page-section-hero flex flex-col gap-5 py-8 sm:py-10 lg:justify-evenly lg:gap-0 lg:py-0">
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
              <p className="animate-hero-enter animate-hero-delay-2 max-w-2xl text-[14.5px] leading-relaxed text-[var(--ink-secondary)] md:text-[15px] xl:text-[17px]">
                {portfolio.profile.heroLead}
              </p>

              <div className="animate-hero-enter animate-hero-delay-3 flex flex-nowrap items-center gap-2 sm:gap-3 md:gap-4">
                <a
                  href="#projects"
                  className="btn-primary group inline-flex h-9 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-[12.5px] font-bold text-white whitespace-nowrap shrink-0 sm:h-auto sm:min-h-[44px] sm:gap-2 sm:rounded-lg sm:px-5 sm:py-2 sm:text-[15px] xl:min-h-[46px] xl:px-6 xl:py-2.5"
                >
                  <span className="relative z-10">View Projects</span>
                  <ArrowRight className="relative z-10 h-3.5 w-3.5 stroke-[2.5] transition-transform duration-150 group-hover:translate-x-1 sm:h-4 sm:w-4" />
                </a>
                <a
                  href="#architecture"
                  className="btn-secondary inline-flex h-9 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-[12.5px] font-semibold whitespace-nowrap shrink-0 sm:h-auto sm:min-h-[44px] sm:gap-2 sm:rounded-lg sm:px-5 sm:py-2 sm:text-[15px] xl:min-h-[46px] xl:py-2.5"
                >
                  System Architecture
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-text)] stroke-[2.25] sm:h-4 sm:w-4" />
                </a>
              </div>

              {/* Front-Page Direct Profile & Resume Hyperlinks */}
              <div
                aria-label="Direct links"
                className="animate-hero-enter animate-hero-delay-4 flex flex-nowrap items-center justify-between gap-2 text-[12.5px] font-medium text-[var(--ink-secondary)] sm:flex-wrap sm:justify-start sm:gap-x-5 sm:gap-y-1 sm:text-[14px] md:text-[15px] lg:gap-y-2 xl:gap-x-6"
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

            {/* Right Column: Subtle Animated Healthcare Data Pipeline Card (placed below KPIs on mobile/tablet) */}
            <div className="animate-hero-enter animate-hero-delay-2 order-4 flex min-w-0 lg:order-none lg:col-span-5">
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

          {/* Full-width 4-Column Real Metrics Row (2x2 directly after hero summary on mobile/tablet) */}
          <div className="animate-hero-enter animate-hero-delay-4 order-3 mt-1 grid grid-cols-2 gap-x-5 gap-y-5 overflow-visible border-t border-[var(--line)] pt-5 pb-1 md:grid-cols-4 md:gap-x-10 lg:order-none lg:mt-0 lg:pb-0 lg:pt-5 xl:pt-6">
            {portfolio.metrics.map((metric) => (
              <div
                key={metric.id}
                className="min-w-0 overflow-visible transition-transform duration-200 hover:-translate-y-0.5"
              >
                <p className="font-mono text-2xl font-medium leading-none tabular-nums text-[var(--ink)] md:text-[1.75rem] xl:text-[2rem]">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold leading-tight text-[var(--ink)] md:truncate xl:mt-2 xl:text-[15px]">
                  {metric.label}
                </p>
                <p className="mt-0.5 text-xs leading-tight text-[var(--ink-muted)] md:truncate xl:mt-1 xl:text-sm">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 01. About & System Architecture */}
        <section
          id="about"
          className="page-section page-section-about border-t border-[var(--line)] py-14 font-['Inter',system-ui,sans-serif] lg:py-3"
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

                {/* Impact Row: pill-shaped chips with icons */}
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
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--ink)] dark:text-zinc-100 xl:text-sm">
                    <Sparkles className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                    AI-assisted UI/UX
                  </span>
                </div>
              </div>

              <div className="space-y-3.5 lg:col-span-7 2xl:space-y-4">
                {portfolio.profile.aboutParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-[var(--ink-secondary)] dark:text-zinc-200 lg:text-[15.5px] xl:text-base 2xl:text-[17px]"
                  >
                    {paragraph.replace(/Athena Telehealth/gi, 'external telehealth')}
                  </p>
                ))}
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
          className="page-section page-section-experience border-t border-[var(--line)] py-14 lg:py-2 xl:py-3"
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
              <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)] dark:text-zinc-300 md:-translate-y-0.5 xl:text-[15px]">
                End-to-end ownership across EMR integrations, reporting automation, and L2 support.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-4 divide-y divide-[var(--line)] border-t border-b border-[var(--line)] lg:mt-0">
              {portfolio.experience.map((item) => (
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
                      <div className="mt-3 flex flex-wrap gap-1.5 xl:mt-3.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--ink)] dark:text-zinc-200"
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
                    <p className="mt-1.5 max-w-4xl text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-200 xl:mt-2 xl:text-[15px] xl:leading-snug 2xl:text-base 2xl:leading-relaxed">
                      {item.summary}
                    </p>
                    <ul className="mt-2.5 space-y-1.5 xl:mt-3 xl:space-y-2 2xl:mt-3.5 2xl:space-y-2.5">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="relative pl-4 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-200 lg:text-[13.5px] xl:text-[14.5px] xl:leading-snug 2xl:text-[15.5px] 2xl:leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[0.48rem] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--accent-text)]"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        {/* 03. Projects */}
        <section
          id="projects"
          className="page-section page-section-projects border-t border-[var(--line)] py-14 lg:justify-start lg:gap-4 lg:pt-4 lg:pb-4 xl:gap-5 xl:pt-5 xl:pb-5 2xl:pt-6"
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

              <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-1.5 self-start rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1.5 lg:self-auto lg:-translate-y-0.5"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const active = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveFilter(filter)}
                      className={`min-h-11 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 lg:min-h-[42px] lg:px-4 lg:py-2 xl:px-4.5 ${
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
            </div>
          </Reveal>

          <Reveal delayMs={80} crisp repeat className="lg:flex lg:flex-1 lg:flex-col lg:justify-center">
            <div className="mt-5 lg:mt-0">
              <ProjectsShowcase
                projects={filteredProjects}
                allProjectsCount={portfolio.projects.length}
                activeFilter={activeFilter}
                onResetFilter={() => setActiveFilter('All')}
                onOpenModal={setSelectedProject}
              />
            </div>
          </Reveal>
        </section>

        {/* 04. Skills */}
        <section
          id="skills"
          className="page-section page-section-skills border-t border-[var(--line)] py-14 lg:py-2 xl:py-3"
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
              <p className="max-w-md text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300 md:text-right xl:text-[15px]">
                Production stack across healthcare integrations, serverless AWS pipelines, and
                relational databases.
              </p>
            </div>
          </Reveal>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-0 lg:grid-cols-5 lg:items-stretch xl:gap-4">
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
            <div className="mt-4 grid grid-cols-1 gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-3.5 md:grid-cols-3 md:gap-8 md:px-6 lg:mt-0 xl:py-4">
              <div>
                <p className="font-mono text-sm font-semibold text-[var(--accent-text)]">
                  EMR &amp; Clinical Data
                </p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
                  Athena, Cerner, ModMed, UrgentIQ · HL7 / SIU / ADT feeds
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-3 md:border-t-0 md:border-l md:pl-8 md:pt-0">
                <p className="font-mono text-sm font-semibold text-[var(--accent-text)]">
                  Scheduling &amp; Sync
                </p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300">
                  Reserve with Google, Microsoft Graph API, Outlook sync
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-3 md:border-t-0 md:border-l md:pl-8 md:pt-0">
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
          className="page-section page-section-appreciation border-t border-[var(--line)] py-14 lg:py-2 xl:py-3"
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
              <p className="max-w-md text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300 md:text-right xl:text-base">
                Direct recognition across executive leadership, product ownership, and L1 client
                support.
              </p>
            </div>
          </Reveal>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-0 xl:gap-6">
            {portfolio.appreciations.map((item, index) => {
              const recognitionTags = [
                '75% reporting continuity · 1-week ramp',
                'Daily & weekend inventory uploads · 2+ months',
                '700+ line custom retention script',
              ];
              return (
                <Reveal key={item.id} delayMs={index * 60} crisp repeat className="h-full">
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

          <Reveal delayMs={180} crisp repeat>
            <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-4 md:grid-cols-3 md:gap-8 md:px-6 lg:mt-0">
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
              <div className="border-t border-[var(--line)] pt-3 md:border-t-0 md:border-l md:pl-8 md:pt-0">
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
              <div className="border-t border-[var(--line)] pt-3 md:border-t-0 md:border-l md:pl-8 md:pt-0">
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
          className="page-section page-section-education border-t border-[var(--line)] py-14 lg:py-2 xl:py-3"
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
              <p className="max-w-md text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300 md:text-right xl:text-base">
                Computer applications degrees paired with full-stack Java and responsive frontend
                engineering credentials.
              </p>
            </div>
          </Reveal>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-0 xl:gap-6">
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

          <div className="mt-5 lg:mt-0">
            <Reveal delayMs={120} crisp repeat>
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                  Certifications &amp; Training
                </h3>
                <span className="font-mono text-[13px] tabular-nums text-[var(--ink-muted)] dark:text-zinc-400">
                  {portfolio.certifications.length} credentials
                </span>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:gap-6">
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
            <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-3.5 md:grid-cols-3 md:gap-8 md:px-6 lg:mt-0 xl:py-4">
              <div>
                <p className="font-mono text-base font-semibold text-[var(--accent-text)]">
                  5 Years Academic Study
                </p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300 xl:text-[15px]">
                  BCA + MCA coursework across algorithms, DBMS, and software engineering.
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-3 md:border-t-0 md:border-l md:pl-8 md:pt-0">
                <p className="font-mono text-base font-semibold text-[var(--accent-text)]">
                  Full-Stack Engineering
                </p>
                <p className="mt-1 text-sm leading-snug text-[var(--ink-secondary)] dark:text-zinc-300 xl:text-[15px]">
                  Java Spring Boot, Node.js APIs, and relational MySQL schema design.
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-3 md:border-t-0 md:border-l md:pl-8 md:pt-0">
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

        {/* 07. Contact (with quiet footer docked inside the final viewport page) */}
        <section
          id="contact"
          className="page-section page-section-contact border-t border-[var(--line)] pt-14 pb-0 lg:justify-between lg:pt-3 xl:pt-4"
        >
          <div className="flex flex-1 flex-col justify-between gap-4 pb-6 lg:gap-4 lg:pb-3 xl:gap-5 xl:pb-4">
            <Reveal crisp repeat>
              <div>
                <p className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-text)] 2xl:text-[15px]">
                  07. Contact
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] lg:text-[1.85rem] xl:text-[2.1rem]">
                  Get in touch
                </h2>
              </div>
            </Reveal>

            <Reveal delayMs={80} crisp repeat className="flex flex-1 flex-col">
              <div className="mt-4 grid flex-1 grid-cols-1 gap-5 lg:mt-0 lg:grid-cols-12 lg:items-stretch lg:gap-7">
                <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                  <div className="flex flex-1 flex-col justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 xl:p-7">
                    <p className="font-mono text-sm font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                      Let&apos;s Connect
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-[var(--ink)] dark:text-zinc-100 lg:text-[17px] xl:text-[19px] xl:leading-relaxed">
                      {portfolio.profile.availabilityNote}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 xl:p-6 space-y-4">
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
                        className="inline-flex min-h-11 items-center gap-2.5 text-[15px] font-semibold text-[var(--ink)] hover:text-[var(--accent-text)] transition-colors break-all lg:min-h-0 xl:text-base"
                      >
                        <EmailBadgeIcon className="h-5 w-5 shrink-0" />
                        {portfolio.profile.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="btn-secondary inline-flex min-h-11 items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 lg:min-h-[38px] lg:py-1.5"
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
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--canvas)] px-3 py-2 font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] whitespace-nowrap lg:min-h-[42px]"
                      >
                        <LinkedInIcon className="h-4 w-4 shrink-0" />
                        LinkedIn
                      </a>
                      <a
                        href={portfolio.profile.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--canvas)] px-3 py-2 font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] whitespace-nowrap lg:min-h-[42px]"
                      >
                        <GitHubBadgeIcon className="h-4 w-4 shrink-0" />
                        GitHub
                      </a>
                      <button
                        type="button"
                        onClick={() => setResumeOpen(true)}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--canvas)] px-3 py-2 font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] whitespace-nowrap lg:min-h-[42px]"
                      >
                        <FileText className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                        Resume
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col lg:col-span-7">
                  <form
                    onSubmit={handleContactSubmit}
                    noValidate
                    className="flex flex-1 flex-col justify-between gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 md:p-6 xl:p-7"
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
                        placeholder="Alex Nair"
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

          {/* Quiet Footer docked at bottom of final Contact page */}
          <footer className="border-t border-[var(--line)] bg-[var(--canvas)]">
            <div className="flex flex-col gap-3 py-3.5 md:flex-row md:items-center md:justify-between xl:py-4">
              <div className="text-[13px] text-[var(--ink-muted)]">
                <p className="font-medium text-[var(--ink)]">
                  {portfolio.profile.name} · Backend Developer &amp; L2 Support
                </p>
                <p className="mt-0.5">
                  © {new Date().getFullYear()} {portfolio.profile.name}. All rights reserved.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[13px]">
                <a
                  href="#top"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft-strong)] px-4 py-2 text-[13px] font-semibold text-[var(--accent-text)] transition-all hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-white whitespace-nowrap shrink-0 lg:min-h-[38px] lg:px-4 lg:py-1.5"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                  Scroll to top
                </a>
              </div>
            </div>
          </footer>
        </section>
      </main>

      {/* Subtle floating Scroll-to-top button across inner sections */}
      <a
        href="#top"
        aria-label="Scroll to top"
        title="Scroll to top"
        className={`no-print fixed right-5 bottom-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--surface)]/95 text-[var(--ink)] shadow-lg backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent-text)] sm:right-6 sm:bottom-6 ${
          showFloatingTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </a>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} data={portfolio} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
