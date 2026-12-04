import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      // Clipboard API unavailable; mailto link remains active
    }
  };

  const socialLinks = [
    {
      label: 'LinkedIn',
      handle: 'karishma-r-3135a7384',
      href: PROFILE.contact.linkedin,
      icon: Linkedin,
    },
    {
      label: 'GitHub',
      handle: 'github.com/karish-r',
      href: PROFILE.contact.github,
      icon: Github,
    },
    {
      label: 'LeetCode',
      handle: 'leetcode.com/u/g5zd93FhR6',
      href: PROFILE.contact.leetcode,
      icon: Code2,
    },
  ];

  return (
    <section
      id="contact"
      className="bg-[#080C16] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Get in Touch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Open to academic collaboration, internship opportunities, and software engineering discussions. Reach out directly via email or connect through the profiles listed here.
            </p>
          </div>

          {/* Right column: Email + Profile cards */}
          <div className="lg:col-span-7 space-y-4">
            {/* Primary Email Block */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/80 bg-[#0E1526] p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Email</p>
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="mt-1 block font-display text-base font-medium text-slate-100 transition-colors hover:text-blue-400 break-all"
                  >
                    {PROFILE.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? 'Email address copied to clipboard.' : ''}
                </span>

                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap"
                >
                  <span>Send Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* External Profiles */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0E1526] p-5 transition-colors duration-150 hover:border-slate-700 hover:bg-[#121B30]"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <ArrowUpRight
                        className="h-4 w-4 text-slate-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-200"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-4">
                      <p className="font-display text-sm font-semibold text-slate-100">
                        {item.label}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-400">
                        {item.handle}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
