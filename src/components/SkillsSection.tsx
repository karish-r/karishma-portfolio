import { Code2, Database, Globe, Layers, Wrench } from 'lucide-react';
import type { ComponentType } from 'react';
import { SKILL_GROUPS } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  languages: Code2,
  web: Globe,
  libraries: Layers,
  databases: Database,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-800/70 bg-[#080C16] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Technical Skills
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Languages, libraries, database systems, and development environments used across coursework and independent builds.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Code2;
            return (
              <div
                key={group.id}
                className="flex flex-col rounded-2xl border border-slate-800/80 bg-[#0E1526] p-6"
              >
                <div className="flex items-center gap-3 pb-4 border-b border-slate-800/80">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-slate-50">
                    {group.category}
                  </h3>
                </div>

                <ul className="mt-4 divide-y divide-slate-800/60 text-sm text-slate-200">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between py-2.5 first:pt-1 last:pb-0"
                    >
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
