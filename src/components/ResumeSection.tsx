
import { ArrowUpRight } from 'lucide-react';

interface ResumeSectionProps {
  onViewResume: () => void;
}

export function ResumeSection({
  onViewResume,
}: ResumeSectionProps) {
  return (
    <section
      id="resume"
      className="border-t border-slate-800/70 bg-[#080C16] px-6 py-20"
    >
      <div className="mx-auto max-w-5xl text-center">

        <h2 className="font-display text-3xl font-bold text-slate-50">
          Resume
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
          Explore my academic background, technical skills,
          projects, certifications, and achievements.
        </p>

        {/* View Resume */}
        <button
          type="button"
          onClick={onViewResume}
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
        >
          View Resume

          <ArrowUpRight
            className="h-4 w-4"
            aria-hidden="true"
          />
        </button>

      </div>
    </section>
  );
}
