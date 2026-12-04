import { ArrowDownRight, Download, Github, Linkedin, Code2, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolio';
import resumePDF from '../assets/Karishma_R_Resume.pdf';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative border-b border-slate-800/70 bg-[#080C16]"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>{PROFILE.university}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="tabular-nums">Class of {PROFILE.expectedGraduation}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {PROFILE.name}
            </h1>

            <p className="mt-4 text-base font-medium leading-relaxed text-blue-400 sm:text-lg">
              {PROFILE.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              {PROFILE.intro}
            </p>

            {/* Primary CTA + Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={resumePDF}
                download="Karishma_R_Resume.pdf"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-slate-500 hover:bg-slate-800/70 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Profiles */}
            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-slate-800/80 pt-6 text-sm text-slate-400">
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 transition-colors duration-150 hover:text-slate-100 whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 transition-colors duration-150 hover:text-slate-100 whitespace-nowrap shrink-0"
              >
                <Linkedin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 transition-colors duration-150 hover:text-slate-100 whitespace-nowrap shrink-0"
              >
                <Code2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>LeetCode</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Subtle animated geometric coordinate & neural mesh visual */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0C1322] p-6 sm:p-8 min-h-[340px] lg:h-full">
              {/* Subtle radial ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-slate-500/5 blur-3xl"
              />

              {/* Top geometric header */}
              <div className="relative z-10 flex items-center justify-between text-xs text-slate-400">
                <span>B.Tech CSE (AI &amp; ML)</span>
                <span className="font-mono tabular-nums text-slate-500">
                  12.97° N, 77.59° E
                </span>
              </div>

              {/* Center subtle animated vector geometry */}
              <div className="relative z-10 my-6 flex flex-1 items-center justify-center">
                <svg
                  viewBox="0 0 320 240"
                  className="h-full max-h-[220px] w-full"
                  role="img"
                  aria-label="Abstract geometric vector network representing algorithms and machine learning"
                >
                  <defs>
                    <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.15" />
                    </linearGradient>
                  </defs>

                  {/* Coordinate grid lines */}
                  <g stroke="#1E293B" strokeWidth="1">
                    <line x1="20" y1="60" x2="300" y2="60" />
                    <line x1="20" y1="120" x2="300" y2="120" />
                    <line x1="20" y1="180" x2="300" y2="180" />
                    <line x1="80" y1="20" x2="80" y2="220" />
                    <line x1="160" y1="20" x2="160" y2="220" />
                    <line x1="240" y1="20" x2="240" y2="220" />
                  </g>

                  {/* Orbital rings */}
                  <motion.circle
                    cx="160"
                    cy="120"
                    r="72"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                    animate={
                      prefersReducedMotion ? undefined : { rotate: 360 }
                    }
                    transition={{
                      duration: 48,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    style={{ originX: '160px', originY: '120px' }}
                  />
                  <circle
                    cx="160"
                    cy="120"
                    r="42"
                    fill="none"
                    stroke="#3B82F6"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />

                  {/* Connecting graph edges */}
                  <g stroke="url(#edgeGrad)" strokeWidth="1.25">
                    <line x1="80" y1="84" x2="160" y2="60" />
                    <line x1="80" y1="84" x2="160" y2="120" />
                    <line x1="80" y1="156" x2="160" y2="120" />
                    <line x1="80" y1="156" x2="160" y2="180" />
                    <line x1="160" y1="60" x2="240" y2="96" />
                    <line x1="160" y1="120" x2="240" y2="96" />
                    <line x1="160" y1="120" x2="240" y2="152" />
                    <line x1="160" y1="180" x2="240" y2="152" />
                  </g>

                  {/* Graph nodes */}
                  <g>
                    <circle cx="80" cy="84" r="4" fill="#94A3B8" />
                    <circle cx="80" cy="156" r="4" fill="#94A3B8" />
                    <circle cx="160" cy="60" r="4.5" fill="#60A5FA" />
                    <motion.circle
                      cx="160"
                      cy="120"
                      r="6"
                      fill="#3B82F6"
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: [0.75, 1, 0.75], scale: [0.95, 1.08, 0.95] }
                      }
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{ originX: '160px', originY: '120px' }}
                    />
                    <circle cx="160" cy="180" r="4.5" fill="#60A5FA" />
                    <circle cx="240" cy="96" r="4" fill="#F1F5F9" />
                    <circle cx="240" cy="152" r="4" fill="#F1F5F9" />
                  </g>
                </svg>
              </div>

              {/* Bottom structured identity summary */}
              <div className="relative z-10 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-5 text-xs">
                <div>
                  <p className="text-slate-400">Core Focus</p>
                  <p className="mt-1 font-medium text-slate-100">
                    Software &amp; AI/ML
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">Primary Stack</p>
                  <p className="mt-1 font-medium text-slate-100">
                    Python · C · MySQL
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
