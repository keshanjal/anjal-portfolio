// src/sections/Projects.jsx
import { Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-8">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-brand-navy dark:text-blue-400" />
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Featured AI & Backend Systems
          </h2>
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Full-stack LLM applications, RAG retrieval pipelines, and computer vision SDKs—switch tabs for engineering deep dives or click{' '}
          <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
            Data Flow
          </span>{' '}
          to inspect the end-to-end architecture.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {portfolioData.projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}