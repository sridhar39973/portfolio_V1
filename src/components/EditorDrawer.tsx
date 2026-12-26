import React, { useEffect, useState } from 'react';
import { Download, Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface EditorDrawerProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
  onSave: (nextData: PortfolioData) => void;
  onReset: () => void;
}

type EditorTab = 'profile' | 'experience' | 'appreciation' | 'certifications';

export const EditorDrawer: React.FC<EditorDrawerProps> = ({
  open,
  data,
  onClose,
  onSave,
  onReset,
}) => {
  const [draft, setDraft] = useState<PortfolioData>(data);
  const [tab, setTab] = useState<EditorTab>('profile');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setDraft(data);
      setStatusMessage(null);
    }
  }, [open, data]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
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
    setStatusMessage('Saved changes to your browser.');
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${draft.profile.name.toLowerCase().replace(/\s+/g, '-')}-portfolio.json`;
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Exported portfolio JSON backup.');
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PortfolioData;
        if (parsed && parsed.profile && Array.isArray(parsed.projects)) {
          setDraft(parsed);
          onSave(parsed);
          setStatusMessage('Imported portfolio JSON successfully.');
        } else {
          setStatusMessage('That file does not match the portfolio format.');
        }
      } catch {
        setStatusMessage('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const inputClass =
    'w-full rounded-md border border-[var(--line-strong)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none';
  const labelClass = 'block text-xs font-medium text-[var(--ink-secondary)] mb-1.5';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Customize portfolio content"
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col border-l border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[var(--ink)]">
              Customize Portfolio
            </h2>
            <p className="text-xs text-[var(--ink-muted)]">
              Add your new company, certificate links, or updates without editing code.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close portfolio editor"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] transition-colors shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-1 border-b border-[var(--line)] px-6 py-3 overflow-x-auto">
          {(
            [
              { id: 'profile', label: 'Profile' },
              { id: 'experience', label: 'Experience' },
              { id: 'appreciation', label: 'Appreciation' },
              { id: 'certifications', label: 'Certifications' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                tab === item.id
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {tab === 'profile' && (
            <>
              <div>
                <label className={labelClass} htmlFor="edit-name">
                  Display Name
                </label>
                <input
                  id="edit-name"
                  className={inputClass}
                  value={draft.profile.name}
                  onChange={(e) => updateProfile('name', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="edit-role">
                  Role Line
                </label>
                <input
                  id="edit-role"
                  className={inputClass}
                  value={draft.profile.roleLine}
                  onChange={(e) => updateProfile('roleLine', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="edit-headline">
                  Hero Headline
                </label>
                <input
                  id="edit-headline"
                  className={inputClass}
                  value={draft.profile.heroHeadline}
                  onChange={(e) => updateProfile('heroHeadline', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="edit-lead">
                  Hero Summary
                </label>
                <textarea
                  id="edit-lead"
                  rows={3}
                  className={inputClass}
                  value={draft.profile.heroLead}
                  onChange={(e) => updateProfile('heroLead', e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="edit-email">
                    Email Address
                  </label>
                  <input
                    id="edit-email"
                    type="email"
                    className={inputClass}
                    value={draft.profile.email}
                    onChange={(e) => updateProfile('email', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="edit-location">
                    Location
                  </label>
                  <input
                    id="edit-location"
                    className={inputClass}
                    value={draft.profile.location}
                    onChange={(e) => updateProfile('location', e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="edit-linkedin">
                    LinkedIn URL
                  </label>
                  <input
                    id="edit-linkedin"
                    className={inputClass}
                    value={draft.profile.linkedinUrl}
                    onChange={(e) => updateProfile('linkedinUrl', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="edit-github">
                    GitHub URL
                  </label>
                  <input
                    id="edit-github"
                    className={inputClass}
                    value={draft.profile.githubUrl}
                    onChange={(e) => updateProfile('githubUrl', e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className={labelClass} htmlFor="edit-resume">
                  Resume URL (PDF / Google Drive link)
                </label>
                <input
                  id="edit-resume"
                  className={inputClass}
                  placeholder="https://drive.google.com/..."
                  value={draft.profile.resumeUrl}
                  onChange={(e) => updateProfile('resumeUrl', e.target.value)}
                />
              </div>
            </>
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
                      Role 0{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          experience: prev.experience.filter((item) => item.id !== exp.id),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)] hover:text-red-500 transition-colors"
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
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setDraft((prev) => ({
                    ...prev,
                    experience: [
                      {
                        id: `exp-${Date.now()}`,
                        role: 'Backend Developer',
                        company: 'New Company',
                        period: 'Present',
                        location: 'India',
                        summary: 'Describe your role and backend architecture work here.',
                        highlights: ['Add key contributions here.'],
                        stack: ['Node.js', 'AWS', 'SQL'],
                      },
                      ...prev.experience,
                    ],
                  }))
                }
                className="inline-flex items-center gap-2 rounded-md border border-[var(--line-strong)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Current Role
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
                      className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)] hover:text-red-500 transition-colors"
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
                        title: 'New Recognition',
                        recognizedBy: 'Recognized by Manager',
                        quote: 'Describe the project or incident impact here.',
                        context: 'Team Feedback',
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-2 rounded-md border border-[var(--line-strong)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors"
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
                      className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)] hover:text-red-500 transition-colors"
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
                className="inline-flex items-center gap-2 rounded-md border border-[var(--line-strong)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Certification
              </button>
            </div>
          )}
        </div>

        <div className="border-t border-[var(--line)] bg-[var(--canvas)] px-6 py-4 space-y-3">
          {statusMessage && (
            <p className="text-xs text-[var(--accent-text)]" role="status">
              {statusMessage}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line-strong)] px-3 py-2 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                Export JSON
              </button>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--line-strong)] px-3 py-2 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] transition-colors">
                <Upload className="h-3.5 w-3.5" />
                Import
                <input
                  type="file"
                  accept="application/json"
                  className="sr-only"
                  onChange={handleImport}
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setStatusMessage('Reset to default template.');
                }}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
            <button
              type="button"
              onClick={handleSave}
              className="btn-primary rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
