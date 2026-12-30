import React, { useEffect, useState } from 'react';
import { Plus, RotateCcw, Save, Trash2, X } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface EditorDrawerProps {
  open: boolean;
  data: PortfolioData;
  onSave: (updated: PortfolioData) => void;
  onReset: () => void;
  onClose: () => void;
}

type EditorTab = 'profile' | 'experience' | 'appreciation' | 'certifications';

export const EditorDrawer: React.FC<EditorDrawerProps> = ({
  open,
  data,
  onSave,
  onReset,
  onClose,
}) => {
  const [tab, setTab] = useState<EditorTab>('profile');
  const [draft, setDraft] = useState<PortfolioData>(data);

  useEffect(() => {
    if (open) {
      setDraft(data);
    }
  }, [open, data]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const updateProfile = <K extends keyof PortfolioData['profile']>(
    field: K,
    value: PortfolioData['profile'][K]
  ) => {
    setDraft((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        [field]: value,
      },
    }));
  };

  const handleSave = () => {
    onSave(draft);
    onClose();
  };

  const handleReset = () => {
    onReset();
    onClose();
  };

  const inputClass =
    'w-full rounded-md border border-[var(--line-strong)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none';

  const labelClass = 'mb-1 block text-xs font-medium text-[var(--ink-muted)]';

  const tabs: { id: EditorTab; label: string }[] = [
    { id: 'profile', label: 'Profile' },
    { id: 'experience', label: 'Experience' },
    { id: 'appreciation', label: 'Appreciation' },
    { id: 'certifications', label: 'Certifications' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col border-l border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-4">
          <div>
            <h2
              id="editor-drawer-title"
              className="font-display text-base font-semibold text-[var(--ink)]"
            >
              Edit Portfolio
            </h2>
            <p className="text-xs text-[var(--ink-muted)]">
              Changes save to your browser via the handler passed to onSave.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 overflow-x-auto border-b border-[var(--line)] px-5 pt-2">
          {tabs.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`border-b-2 px-3 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'border-[var(--accent)] text-[var(--accent-text)]'
                    : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {tab === 'profile' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="ed-name">
                    Name
                  </label>
                  <input
                    id="ed-name"
                    className={inputClass}
                    value={draft.profile.name}
                    onChange={(e) => updateProfile('name', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="ed-email">
                    Email
                  </label>
                  <input
                    id="ed-email"
                    type="email"
                    className={inputClass}
                    value={draft.profile.email}
                    onChange={(e) => updateProfile('email', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="ed-role">
                  Role Line
                </label>
                <input
                  id="ed-role"
                  className={inputClass}
                  value={draft.profile.roleLine}
                  onChange={(e) => updateProfile('roleLine', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="ed-headline">
                  Hero Headline
                </label>
                <input
                  id="ed-headline"
                  className={inputClass}
                  value={draft.profile.heroHeadline}
                  onChange={(e) => updateProfile('heroHeadline', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="ed-lead">
                  Hero Lead
                </label>
                <textarea
                  id="ed-lead"
                  rows={3}
                  className={inputClass}
                  value={draft.profile.heroLead}
                  onChange={(e) => updateProfile('heroLead', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="ed-location">
                  Location / Status
                </label>
                <input
                  id="ed-location"
                  className={inputClass}
                  value={draft.profile.location}
                  onChange={(e) => updateProfile('location', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="ed-linkedin">
                    LinkedIn URL
                  </label>
                  <input
                    id="ed-linkedin"
                    className={inputClass}
                    placeholder="https://linkedin.com/in/..."
                    value={draft.profile.linkedinUrl}
                    onChange={(e) => updateProfile('linkedinUrl', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="ed-github">
                    GitHub URL
                  </label>
                  <input
                    id="ed-github"
                    className={inputClass}
                    placeholder="https://github.com/..."
                    value={draft.profile.githubUrl}
                    onChange={(e) => updateProfile('githubUrl', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="ed-resume">
                  Resume URL (Google Drive / PDF)
                </label>
                <input
                  id="ed-resume"
                  className={inputClass}
                  placeholder="https://drive.google.com/..."
                  value={draft.profile.resumeUrl}
                  onChange={(e) => updateProfile('resumeUrl', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="ed-about-heading">
                  About Heading
                </label>
                <input
                  id="ed-about-heading"
                  className={inputClass}
                  value={draft.profile.aboutHeading}
                  onChange={(e) => updateProfile('aboutHeading', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="ed-availability">
                  Availability Note
                </label>
                <textarea
                  id="ed-availability"
                  rows={2}
                  className={inputClass}
                  value={draft.profile.availabilityNote}
                  onChange={(e) => updateProfile('availabilityNote', e.target.value)}
                />
              </div>
            </div>
          )}

          {tab === 'experience' && (
            <div className="space-y-6">
              {draft.experience.map((exp, index) => (
                <div
                  key={exp.id}
                  className="space-y-3 border-b border-[var(--line)] pb-6 last:border-b-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--accent-text)]">
                      Experience 0{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          experience: prev.experience.filter((item) => item.id !== exp.id),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)] transition-colors hover:text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                  <input
                    className={inputClass}
                    placeholder="Role Title"
                    value={exp.role}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        experience: prev.experience.map((item) =>
                          item.id === exp.id ? { ...item, role: e.target.value } : item
                        ),
                      }))
                    }
                  />
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      className={inputClass}
                      placeholder="Company Name"
                      value={exp.company}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          experience: prev.experience.map((item) =>
                            item.id === exp.id ? { ...item, company: e.target.value } : item
                          ),
                        }))
                      }
                    />
                    <input
                      className={inputClass}
                      placeholder="Period"
                      value={exp.period}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          experience: prev.experience.map((item) =>
                            item.id === exp.id ? { ...item, period: e.target.value } : item
                          ),
                        }))
                      }
                    />
                  </div>
                  <input
                    className={inputClass}
                    placeholder="Location"
                    value={exp.location}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        experience: prev.experience.map((item) =>
                          item.id === exp.id ? { ...item, location: e.target.value } : item
                        ),
                      }))
                    }
                  />
                  <textarea
                    rows={2}
                    className={inputClass}
                    placeholder="Short summary"
                    value={exp.summary}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        experience: prev.experience.map((item) =>
                          item.id === exp.id ? { ...item, summary: e.target.value } : item
                        ),
                      }))
                    }
                  />
                  <div>
                    <label className={labelClass}>Highlights (one per line)</label>
                    <textarea
                      rows={4}
                      className={inputClass}
                      value={exp.highlights.join('\n')}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          experience: prev.experience.map((item) =>
                            item.id === exp.id
                              ? { ...item, highlights: e.target.value.split('\n') }
                              : item
                          ),
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Tech Stack (comma separated)</label>
                    <input
                      className={inputClass}
                      value={exp.stack.join(', ')}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          experience: prev.experience.map((item) =>
                            item.id === exp.id
                              ? {
                                  ...item,
                                  stack: e.target.value
                                    .split(',')
                                    .map((s) => s.trim())
                                    .filter(Boolean),
                                }
                              : item
                          ),
                        }))
                      }
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setDraft((prev) => ({
                    ...prev,
                    experience: [
                      ...prev.experience,
                      {
                        id: `exp-${Date.now()}`,
                        role: 'New Role',
                        company: 'Company Name',
                        period: 'Present',
                        location: '',
                        summary: '',
                        highlights: [],
                        stack: [],
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-2 rounded-md border border-[var(--line-strong)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Experience
              </button>
            </div>
          )}

          {tab === 'appreciation' && (
            <div className="space-y-6">
              {draft.appreciations.map((app, index) => (
                <div
                  key={app.id}
                  className="space-y-3 border-b border-[var(--line)] pb-6 last:border-b-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--accent-text)]">
                      Appreciation 0{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          appreciations: prev.appreciations.filter((item) => item.id !== app.id),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)] transition-colors hover:text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                  <input
                    className={inputClass}
                    placeholder="Title"
                    value={app.title}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        appreciations: prev.appreciations.map((item) =>
                          item.id === app.id ? { ...item, title: e.target.value } : item
                        ),
                      }))
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Recognized by"
                    value={app.recognizedBy}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        appreciations: prev.appreciations.map((item) =>
                          item.id === app.id ? { ...item, recognizedBy: e.target.value } : item
                        ),
                      }))
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Context"
                    value={app.context}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        appreciations: prev.appreciations.map((item) =>
                          item.id === app.id ? { ...item, context: e.target.value } : item
                        ),
                      }))
                    }
                  />
                  <textarea
                    rows={3}
                    className={inputClass}
                    placeholder="Details"
                    value={app.quote}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        appreciations: prev.appreciations.map((item) =>
                          item.id === app.id ? { ...item, quote: e.target.value } : item
                        ),
                      }))
                    }
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setDraft((prev) => ({
                    ...prev,
                    appreciations: [
                      ...prev.appreciations,
                      {
                        id: `app-${Date.now()}`,
                        title: 'New Appreciation',
                        recognizedBy: '',
                        quote: '',
                        context: '',
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-2 rounded-md border border-[var(--line-strong)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Appreciation
              </button>
            </div>
          )}

          {tab === 'certifications' && (
            <div className="space-y-6">
              {draft.certifications.map((cert, index) => (
                <div
                  key={cert.id}
                  className="space-y-3 border-b border-[var(--line)] pb-6 last:border-b-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--accent-text)]">
                      Certification 0{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          certifications: prev.certifications.filter((item) => item.id !== cert.id),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)] transition-colors hover:text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                  <input
                    className={inputClass}
                    placeholder="Certification Title"
                    value={cert.title}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        certifications: prev.certifications.map((item) =>
                          item.id === cert.id ? { ...item, title: e.target.value } : item
                        ),
                      }))
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Issuer"
                    value={cert.issuer}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        certifications: prev.certifications.map((item) =>
                          item.id === cert.id ? { ...item, issuer: e.target.value } : item
                        ),
                      }))
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Certificate URL (https://...)"
                    value={cert.url}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        certifications: prev.certifications.map((item) =>
                          item.id === cert.id ? { ...item, url: e.target.value } : item
                        ),
                      }))
                    }
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setDraft((prev) => ({
                    ...prev,
                    certifications: [
                      ...prev.certifications,
                      {
                        id: `cert-${Date.now()}`,
                        title: 'New Certification',
                        issuer: 'Certification',
                        url: '',
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-2 rounded-md border border-[var(--line-strong)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Certification
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] bg-[var(--surface)] px-5 py-3.5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Defaults
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary rounded-lg px-4 py-2 text-xs font-medium"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white"
            >
              <Save className="h-3.5 w-3.5" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};