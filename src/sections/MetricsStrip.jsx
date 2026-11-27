import { portfolioData } from '../data/portfolioData';

export default function MetricsStrip() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-16">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {portfolioData.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#111827]"
          >
            <p className="font-mono text-2xl font-bold text-brand-navy sm:text-3xl dark:text-blue-400">
              {metric.value}
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {metric.label}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {metric.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}