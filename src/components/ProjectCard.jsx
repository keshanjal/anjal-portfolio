// src/components/ProjectCard.jsx
import { useState, useEffect } from 'react';
import {
  ExternalLink,
  ShieldCheck,
  Layers,
  Workflow,
  X,
  ArrowDown,
  Lock,
} from 'lucide-react';

function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export default function ProjectCard({ project }) {
  const [activeTab, setActiveTab] = useState('primary');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen]);

  const primaryBullets = project.qaNotes || [];
  const secondaryBullets = project.highlights || [];

  return (
    <>
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/50 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-blue-500/40">
        <div>
          {/* Top Row: Badge + Links */}
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="rounded-md bg-blue-50 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
              {project.badge}
            </span>

            <div className="flex items-center gap-2.5">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>Code</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <Lock className="h-3 w-3" />
                  <span>Case Study</span>
                </span>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 transition hover:text-blue-500 dark:text-blue-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live</span>
                </a>
              )}
            </div>
          </div>

          {/* Title & Description */}
          <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white">
            {project.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
            {project.description}
          </p>

          {/* Toggle + Data Flow Modal Button */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-slate-900">
              <button
                onClick={() => setActiveTab('primary')}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition ${
                  activeTab === 'primary'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <ShieldCheck className="h-3 w-3 text-emerald-500" />
                <span>{project.primaryTabLabel || 'Testing & Edge Cases'}</span>
              </button>
              <button
                onClick={() => setActiveTab('secondary')}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition ${
                  activeTab === 'secondary'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Layers className="h-3 w-3 text-blue-500" />
                <span>{project.secondaryTabLabel || 'Architecture'}</span>
              </button>
            </div>

            {project.architectureFlow && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-1 rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-1 font-mono text-[11px] font-medium text-blue-600 transition hover:bg-blue-500/20 dark:text-blue-400"
              >
                <Workflow className="h-3 w-3" />
                <span>Data Flow</span>
              </button>
            )}
          </div>

          {/* Tab Bullet Content */}
          <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
            {(activeTab === 'primary' ? primaryBullets : secondaryBullets).map(
              (point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                      activeTab === 'primary' ? 'bg-emerald-500' : 'bg-blue-500'
                    }`}
                  />
                  <span>{point}</span>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Tech Stack Footer */}
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800/90 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Architecture & Data Flow Modal */}
      {isModalOpen && project.architectureFlow && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0F172A]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  System Request & Validation Lifecycle
                </span>
                <h4 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h4>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-2">
              {project.architectureFlow.map((node, index) => (
                <div key={node.step}>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/90">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {node.step}
                      </span>
                      <span className="rounded bg-slate-200/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                        {node.component}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      {node.detail}
                    </p>
                  </div>

                  {index < project.architectureFlow.length - 1 && (
                    <div className="flex justify-center py-1 text-slate-400 dark:text-slate-600">
                      <ArrowDown className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}