import { useState } from 'react';
import { ArrowUpRight, Github, Layers, Maximize2 } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function PortfolioWireframePreview() {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between bg-[#090F1E] p-5 text-left select-none"
      aria-label="Architectural wireframe preview of Personal E-Portfolio Website"
    >
      {/* Simulated browser bar */}
      <div className="flex items-center justify-between border-b border-slate-800/90 pb-3">
        <span className="font-display text-xs font-semibold text-slate-200">
          Karishma R.
        </span>
        <div className="flex items-center gap-3 text-[11px] text-slate-400">
          <span>About</span>
          <span>Projects</span>
          <span className="text-blue-400">Contact</span>
        </div>
      </div>

      {/* Simulated hero wireframe */}
      <div className="my-auto py-3">
        <p className="text-[11px] font-medium text-blue-400">
          CS (AI &amp; ML) Undergraduate
        </p>
        <div className="mt-1.5 h-3 w-40 rounded-sm bg-slate-100/90" />
        <div className="mt-2 h-2 w-56 rounded-sm bg-slate-500/50" />
        <div className="mt-1.5 h-2 w-48 rounded-sm bg-slate-600/40" />
        <div className="mt-4 flex items-center gap-2">
          <div className="h-5 w-20 rounded bg-blue-600/80" />
          <div className="h-5 w-20 rounded border border-slate-700 bg-slate-900" />
        </div>
      </div>

      {/* Simulated 3-column responsive grid */}
      <div className="grid grid-cols-3 gap-2.5 border-t border-slate-800/90 pt-3">
        <div className="rounded border border-slate-800 bg-slate-900/70 p-2">
          <div className="h-1.5 w-10 rounded-sm bg-slate-400/60" />
          <div className="mt-1.5 h-1.5 w-14 rounded-sm bg-slate-600/50" />
        </div>
        <div className="rounded border border-slate-800 bg-slate-900/70 p-2">
          <div className="h-1.5 w-12 rounded-sm bg-blue-400/70" />
          <div className="mt-1.5 h-1.5 w-14 rounded-sm bg-slate-600/50" />
        </div>
        <div className="rounded border border-slate-800 bg-slate-900/70 p-2">
          <div className="h-1.5 w-9 rounded-sm bg-slate-400/60" />
          <div className="mt-1.5 h-1.5 w-14 rounded-sm bg-slate-600/50" />
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);

  if (project.previewType === 'portfolio-wireframe') {
    return <PortfolioWireframePreview />;
  }

  if (!project.image || imgError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#090D16] p-6 text-center">
        <Layers className="h-8 w-8 text-blue-400" aria-hidden="true" />
        <p className="mt-3 font-display text-sm font-medium text-slate-200">
          {project.title}
        </p>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt ?? project.title}
      onError={() => setImgError(true)}
      loading="lazy"
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="border-b border-slate-800/70 bg-[#0A0F1C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Featured Projects
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Selected academic and independent software projects built with Python, C, SQL, and web technologies.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0F1629] transition-colors duration-200 hover:border-slate-700"
            >
              {/* Visual header (4:3) */}
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Inspect ${project.title} details`}
                className="group/preview relative aspect-[4/3] w-full overflow-hidden border-b border-slate-800/80 bg-[#080C16] cursor-pointer text-left"
              >
                <ProjectVisual project={project} />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#080C16]/85 px-2.5 py-1.5 text-xs font-medium text-slate-200 opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  <span>Details</span>
                </span>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-blue-400">
                    {project.category}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-slate-50">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-800/80">
                  {/* Unboxed technology metadata with typographic separators */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-400">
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

                  {/* Action row */}
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap shrink-0"
                    >
                      <Github className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                      <span>
                        {project.isRepoSpecific ? 'View Repository' : 'GitHub Profile'}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    </a>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[40px] items-center px-2 py-2 text-xs font-medium text-slate-400 transition-colors hover:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Overview
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
