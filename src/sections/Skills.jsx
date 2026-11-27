import { Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-8 flex items-center gap-2.5">
        <Wrench className="h-5 w-5 text-brand-navy dark:text-blue-400" />
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Technical Arsenal
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {portfolioData.skillCategories.map((category) => (
          <div
            key={category.title}
            className={`rounded-xl border p-6 shadow-sm ${
              category.badge !== 'TECH STACK'
                ? 'border-blue-500/40 bg-white dark:border-blue-500/30 dark:bg-[#111827]'
                : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]'
            }`}
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {category.title}
              </h3>
              <span className="shrink-0 rounded bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-blue-600 dark:text-blue-400">
                {category.badge}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}