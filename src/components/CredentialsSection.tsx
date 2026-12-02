import { Award, CheckCircle2 } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolio';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="border-b border-slate-800/70 bg-[#080C16] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Certifications */}
          <div id="certifications" className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Certifications
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Verified coursework completed in algorithms, Python programming, data analysis, and visualization.
            </p>

            <div className="mt-8 divide-y divide-slate-800/80 rounded-2xl border border-slate-800/80 bg-[#0E1526]">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center sm:gap-6"
                >
                  <div className="flex items-start gap-3">
                    <Award
                      className="mt-0.5 h-4 w-4 text-blue-400 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-medium text-slate-100">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">{cert.issuer}</p>
                    </div>
                  </div>
                  <span className="pl-7 font-mono text-xs tabular-nums text-slate-400 sm:pl-0 shrink-0">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div id="achievements" className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Achievements
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Academic milestones and self-directed technical initiatives.
            </p>

            <ul className="mt-8 space-y-4 rounded-2xl border border-slate-800/80 bg-[#0E1526] p-6">
              {ACHIEVEMENTS.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
