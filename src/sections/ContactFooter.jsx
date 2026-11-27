import { useState } from 'react';
import { Copy, Check, Mail, MapPin, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const { profile } = portfolioData;

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="mx-auto max-w-5xl px-6 pb-16 pt-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12 dark:border-slate-800 dark:bg-[#111827]">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {profile.footerEyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          Looking for an SDET who tests APIs, web/mobile releases & AI systems?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {profile.aboutHook}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Email Copied!' : profile.email}</span>
          </button>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Mail className="h-4 w-4" />
            <span>Send Mail</span>
          </a>

          <a
            href={profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <FileText className="h-4 w-4" />
            <span>View Resume</span>
          </a>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <MapPin className="h-3.5 w-3.5" />
          <span>{profile.location} • {profile.phone}</span>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row dark:text-slate-500">
        <p>© 2026 {profile.name} • SDET, API Automation & AI QA Engineer</p>
        <p className="font-mono">API Testing • RAG & LLM Evaluation • Immediate Joiner</p>
      </div>
    </footer>
  );
}