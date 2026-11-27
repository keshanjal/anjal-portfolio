import { Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-8 flex items-center gap-2.5">
        <Briefcase className="h-5 w-5 text-brand-navy dark:text-blue-400" />
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Professional Experience
        </h2>
      </div>

      <div className="space-y-6">
        {portfolioData.experience.map((job) => (
          <div
            key={job.company}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {job.role}
                </h3>
                <p className="text-sm font-semibold text-brand-navy dark:text-blue-400">
                  {job.company}
                </p>
              </div>
              <span className="w-fit rounded-md border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {job.period}
              </span>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {job.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-blue-50 px-2.5 py-1 font-mono text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}