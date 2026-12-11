import { Compass } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function EngineeringPillars() {
  return (
    <section id="approach" className="mx-auto max-w-5xl px-6 py-14">
      <div className="mb-8">
        <div className="flex items-center gap-2.5">
          <Compass className="h-5 w-5 text-brand-navy dark:text-blue-400" />
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            How I Architect Backend & Applied AI Systems
          </h2>
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          One engineering mindset across Python APIs, RAG retrieval pipelines, database integrity, and automated vision tooling.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {portfolioData.pillars.map((pillar) => (
          <div
            key={pillar.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-blue-500/40"
          >
            <div>
              <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                {pillar.id}
              </span>
              <h3 className="mt-2 text-base font-bold leading-snug text-slate-900 dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {pillar.description}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800/80">
              {pillar.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:bg-slate-800/90 dark:text-slate-300"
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