
import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Download,
  FileWarning,
  X,
} from 'lucide-react';

import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';

// Import PDF from the existing src/assets directory.
// Vite automatically bundles the PDF during deployment.
const resumePDF = new URL(
  '../assets/Karishma_R_Resume.pdf',
  import.meta.url
).href;

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [status, setStatus] = useState<
    'checking' | 'available' | 'missing'
  >('checking');

  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  // Check whether the resume PDF is available.
  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    setStatus('checking');
    setDownloadError('');

    fetch(resumePDF, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;

        const contentType = res.headers.get('content-type') ?? '';

        if (
          res.ok &&
          contentType.toLowerCase().includes('application/pdf')
        ) {
          setStatus('available');
        } else {
          setStatus('missing');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStatus('missing');
        }
      });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  // Download PDF using a Blob URL.
  const handleDownload = async () => {
    if (isDownloading) return;

    setIsDownloading(true);
    setDownloadError('');

    let blobUrl: string | null = null;

    try {
      const response = await fetch(resumePDF);

      if (!response.ok) {
        throw new Error('Unable to fetch resume PDF.');
      }

      const blob = await response.blob();

      if (blob.size === 0) {
        throw new Error('The resume PDF is empty.');
      }

      const pdfBlob = new Blob([blob], {
        type: 'application/pdf',
      });

      blobUrl = window.URL.createObjectURL(pdfBlob);

      const link = document.createElement('a');

      link.href = blobUrl;
      link.download = 'Karishma_R_Resume.pdf';
      link.style.display = 'none';

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Allow the browser time to process the download.
      const urlToRevoke = blobUrl;

      window.setTimeout(() => {
        window.URL.revokeObjectURL(urlToRevoke);
      }, 60000);

      blobUrl = null;

    } catch (error) {
      console.error('Resume download error:', error);

      setDownloadError(
        'Unable to download the resume. Please try again or use Open in New Tab.'
      );

      if (blobUrl) {
        window.URL.revokeObjectURL(blobUrl);
      }
    } finally {
      setIsDownloading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1425] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-800/80 px-6 py-4">

          <div>
            <h3
              id="resume-modal-title"
              className="font-display text-lg font-semibold text-slate-50"
            >
              {PROFILE.name} — Resume
            </h3>

            <p className="text-xs text-slate-400">
              {PROFILE.resumeFileName}
            </p>
          </div>

          <div className="flex items-center gap-3">

            {/* Open in New Tab */}
            {status === 'available' && (
              <a
                href={resumePDF}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                <span>Open in New Tab</span>

                <ArrowUpRight
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
              </a>
            )}

            {/* Download PDF */}
            <button
              type="button"
              onClick={handleDownload}
              disabled={
                isDownloading ||
                status !== 'available'
              }
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Download
                className="h-3.5 w-3.5"
                aria-hidden="true"
              />

              <span>
                {isDownloading
                  ? 'Preparing PDF...'
                  : 'Download PDF'}
              </span>
            </button>

            {/* Close Modal */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-slate-600 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

          </div>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6">

          {/* Checking PDF */}
          {status === 'checking' && (
            <div className="flex h-80 items-center justify-center text-sm text-slate-400">
              Checking resume document availability...
            </div>
          )}

          {/* PDF Available */}
          {status === 'available' && (
            <>
              <iframe
                src={resumePDF}
                title="Karishma R. Resume PDF"
                className="h-[68vh] w-full rounded-xl border border-slate-800 bg-slate-950"
              />

              {downloadError && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-red-900/60 bg-red-950/30 p-3 text-xs text-red-300"
                >
                  {downloadError}
                </div>
              )}
            </>
          )}

          {/* PDF Missing */}
          {status === 'missing' && (
            <div className="space-y-6">

              <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-[#080C16] p-4 text-sm text-slate-300">

                <FileWarning
                  className="mt-0.5 h-5 w-5 text-blue-400 shrink-0"
                  aria-hidden="true"
                />

                <div>
                  <p className="font-medium text-slate-100">
                    Unable to load your resume PDF.
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Please try again later. Your resume summary
                    is available below.
                  </p>
                </div>

              </div>

              {/* Resume Summary */}
              <div className="rounded-xl border border-slate-800/80 bg-[#0A0F1C] p-6 space-y-6 text-sm">

                {/* Profile */}
                <div className="border-b border-slate-800/80 pb-4">
                  <h4 className="font-display text-xl font-bold text-slate-50">
                    {PROFILE.name}
                  </h4>

                  <p className="mt-1 text-xs text-blue-400">
                    {PROFILE.headline}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {PROFILE.location} · {PROFILE.contact.email}
                  </p>
                </div>

                {/* Education */}
                <div>
                  <h5 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Education
                  </h5>

                  <div className="mt-2 space-y-2">
                    {EDUCATION.map((edu) => (
                      <div
                        key={edu.id}
                        className="flex flex-col sm:flex-row sm:justify-between gap-1"
                      >
                        <div>
                          <p className="font-medium text-slate-100">
                            {edu.degree}
                          </p>

                          <p className="text-xs text-slate-400">
                            {edu.institution}, {edu.location}
                          </p>
                        </div>

                        <div className="text-xs font-mono tabular-nums text-slate-300 sm:text-right">
                          <p>{edu.period}</p>

                          <p className="text-blue-400">
                            {edu.highlights
                              .map(
                                (h) =>
                                  `${h.label}: ${h.value}`
                              )
                              .join(' · ')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Skills */}
                <div>
                  <h5 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Technical Skills
                  </h5>

                  <div className="mt-2 space-y-1.5 text-xs text-slate-300">
                    {SKILL_GROUPS.map((group) => (
                      <p key={group.id}>
                        <span className="font-medium text-slate-100">
                          {group.category}:{' '}
                        </span>

                        {group.items.join(', ')}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div>
                  <h5 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Projects
                  </h5>

                  <ul className="mt-2 space-y-2 text-xs text-slate-300">
                    {PROJECTS.map((project) => (
                      <li key={project.id}>
                        <span className="font-medium text-slate-100">
                          {project.title}
                        </span>{' '}

                        <span className="text-slate-400">
                          ({project.technologies.join(', ')})
                        </span>{' '}

                        — {project.summary}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Certifications and Achievements */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  {/* Certifications */}
                  <div>
                    <h5 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Certifications
                    </h5>

                    <ul className="mt-2 space-y-1 text-xs text-slate-300">
                      {CERTIFICATIONS.map((c) => (
                        <li key={c.id}>
                          {c.title} — {c.issuer} ({c.year})
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h5 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Achievements
                    </h5>

                    <ul className="mt-2 space-y-1 text-xs text-slate-300">
                      {ACHIEVEMENTS.map((a, idx) => (
                        <li key={idx}>{a}</li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
          }
