import { PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-800/70 bg-[#080C16] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Section title */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              About Me
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Engineering fundamentals, structured problem-solving, and data-driven software.
            </p>
          </div>

          {/* Right column: Narrative and grounded profile metadata */}
          <div className="lg:col-span-8">
            <div className="space-y-5 text-base leading-relaxed text-slate-300">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-8 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-slate-400">Degree Program</dt>
                <dd className="mt-1.5 text-sm font-medium text-slate-100">
                  {PROFILE.degree}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-400">Institution</dt>
                <dd className="mt-1.5 text-sm font-medium text-slate-100">
                  {PROFILE.university}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-400">Location</dt>
                <dd className="mt-1.5 text-sm font-medium text-slate-100">
                  {PROFILE.location}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-400">Expected Graduation</dt>
                <dd className="mt-1.5 font-mono text-sm font-medium tabular-nums text-slate-100">
                  {PROFILE.expectedGraduation}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
