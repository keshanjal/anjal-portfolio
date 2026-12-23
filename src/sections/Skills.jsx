import { Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2.5">
            <Wrench className="h-5 w-5 text-brand-navy dark:text-blue-400" />
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Technical Arsenal
            </h2>
          </div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Frontend &amp; backend QA, RESTful APIs, dataflow and report consistency, load testing, and applied AI systems.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
          <span className="h-2 w-2 shrink-0 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
          <span>Core strengths</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {portfolioData.skillCategories.map((category) => (
          <div
            key={category.title}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-blue-500/30"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {category.title}
              </h3>
              <span className="shrink-0 rounded bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-blue-600 dark:text-blue-400">
                {category.badge}
              </span>
            </div>

            {category.subtitle && (
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {category.subtitle}
              </p>
            )}

            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
              {category.skills.map((skill) => {
                const isObj = skill !== null && typeof skill === 'object';
                const skillName = isObj ? skill.name : skill;
                const isPrimary = isObj && Boolean(skill.primary);

                return (
                  <span
                    key={skillName}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs ${
                      isPrimary
                        ? 'border-blue-500/30 bg-blue-50/70 font-medium text-slate-900 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-slate-100'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300'
                    }`}
                  >
                    <span>{skillName}</span>
                    {isPrimary && (
                      <span
                        title="Core strength"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.9)]"
                      />
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}