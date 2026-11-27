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
            Featured AI & Full-Stack Systems
          </h2>
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Production-deployed RAG and LLM applications—toggle between system architecture and QA / AI evaluation checks on each card.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {portfolioData.projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}