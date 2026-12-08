import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  useAccessibleModal(Boolean(project), onClose, dialogRef);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0D1425] p-6 sm:p-8 shadow-2xl focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div>
            <p className="text-xs font-medium text-blue-400">{project.category}</p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-semibold text-slate-50"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-slate-600 hover:text-white shrink-0 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {project.image && (
          <div className="mt-6 overflow-hidden rounded-xl border border-slate-800 bg-[#080C16] aspect-[4/3]">
            {imgError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#090D16] p-6 text-center">
                <Layers className="h-8 w-8 text-blue-400" aria-hidden="true" />
                <p className="mt-3 font-display text-sm font-medium text-slate-200">
                  {project.title}
                </p>
              </div>
            ) : (
              <img
                src={project.image}
                alt={project.imageAlt ?? project.title}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        )}

        {project.galleryImages && project.galleryImages.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="More project screenshots">
            {project.galleryImages.map((image) => (
              <figure key={image.src} className="overflow-hidden rounded-lg border border-slate-800 bg-[#080C16]">
                <img src={image.src} alt={image.alt} loading="lazy" className="aspect-video h-full w-full object-cover" />
              </figure>
            ))}
          </div>
        )}

        <div className="mt-6">
          <p className="text-sm leading-relaxed text-slate-200">{project.summary}</p>

          <h4 className="mt-6 font-display text-sm font-semibold text-slate-100">
            Implementation Highlights
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.details.map((detail, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 text-blue-400 shrink-0"
                  aria-hidden="true"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-5 text-xs text-slate-400">
            <span className="font-medium text-slate-300">Technologies:</span>
            {project.technologies.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2">
                <span>{tech}</span>
                {idx < project.technologies.length - 1 && (
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-800/80 pt-5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>
              {project.isRepoSpecific ? 'View Source on GitHub' : 'Visit GitHub Profile'}
            </span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
