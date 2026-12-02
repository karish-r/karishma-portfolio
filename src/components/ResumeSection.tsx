import { Download, Eye, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ResumeSectionProps {
  onViewResume: () => void;
}

export function ResumeSection({ onViewResume }: ResumeSectionProps) {
  return (
    <section
      id="resume"
      className="border-b border-slate-800/70 bg-[#0A0F1C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 rounded-2xl border border-slate-800/80 bg-[#0F1629] p-8 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-xs font-medium text-blue-400">
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Curriculum Vitae</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Resume &amp; Academic Record
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Review my complete academic coursework, programming background, certifications, and project summaries in PDF format for internship and placement opportunities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onViewResume}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Eye className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>View Resume</span>
            </button>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
