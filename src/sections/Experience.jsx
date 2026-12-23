import { Briefcase, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-8">
        <div className="flex items-center gap-2.5">
          <Briefcase className="h-5 w-5 text-brand-navy dark:text-blue-400" />
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Professional Experience
          </h2>
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          1.5 years of QA / SDET ownership across frontend and backend systems, RESTful APIs, MongoDB validation, and release quality.
        </p>
      </div>

      <div className="space-y-6">
        {portfolioData.experience.map((item) => (
          <div
            key={`${item.company}-${item.role}-${item.type || item.period}`}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-500/40 sm:p-8 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-blue-500/30"
          >
            {/* Header Row */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {item.role}
                  </h3>
                  {item.type && (
                    <span className="shrink-0 rounded bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
                      {item.type}
                    </span>
                  )}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                  <span>{item.company}</span>
                  <span className="text-slate-400">•</span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    {item.location}
                  </span>
                </div>
              </div>

              <span className="inline-flex w-fit items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium leading-snug text-emerald-700 md:shrink-0 dark:text-emerald-400">
                {item.period}
              </span>
            </div>

            {/* 1-Line Product Domain Context + Divider */}
            {item.domainContext && (
              <div className="mt-4 border-y border-slate-100 py-3 dark:border-slate-800/80">
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Product Context:{' '}
                  </span>
                  {item.domainContext}
                </p>
              </div>
            )}

            {/* Bullet Points */}
            {item.highlights?.length > 0 && (
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Tags */}
            {item.tags?.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}