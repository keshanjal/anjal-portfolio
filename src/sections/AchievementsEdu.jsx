import { Trophy, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function AchievementsEdu() {
  const { achievements, education } = portfolioData;

  return (
    <section id="achievements" className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid gap-8 md:grid-cols-12">
        {/* Honors & Achievements (7 cols) */}
        <div className="md:col-span-7">
          <div className="mb-5 flex items-center gap-2.5">
            <Trophy className="h-5 w-5 text-brand-navy dark:text-blue-400" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Honors & Competitive Programming
            </h2>
          </div>

          <div className="space-y-3">
            {achievements.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#111827]"
              >
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education (5 cols) */}
        <div className="md:col-span-5">
          <div className="mb-5 flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-brand-navy dark:text-blue-400" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Education
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111827]">
            <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {education.period}
            </span>
            <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
              {education.institution}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {education.location}
            </p>
            <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
              {education.degree}
            </p>
            <p className="mt-2 font-mono text-xs font-semibold text-brand-navy dark:text-blue-400">
              CGPA: {education.cgpa}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}