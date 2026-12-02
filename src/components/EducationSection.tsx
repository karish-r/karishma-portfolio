import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-slate-800/70 bg-[#0A0F1C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Education
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Academic trajectory and verified coursework performance.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EDUCATION.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0F1629] p-6 sm:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <GraduationCap
                      className="h-4 w-4 text-blue-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.institution}</span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span>{item.location}</span>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-slate-400 whitespace-nowrap shrink-0">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-slate-50">
                  {item.degree}
                </h3>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-5 sm:grid-cols-2">
                {item.highlights.map((metric) => (
                  <div key={metric.label}>
                    <p className="text-xs text-slate-400">{metric.label}</p>
                    <p className="mt-1 font-mono text-lg font-medium tabular-nums text-blue-400">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
