import { useState } from 'react';
import {
  Copy,
  Check,
  Mail,
  MapPin,
  FileText,
  Phone,
  Code2,
  ArrowUp,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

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

function LinkedInIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function ContactFooter({ onNavigate }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const { profile } = portfolioData;

  const dialPhone = profile.phone.replace(/[^+\d]/g, '');

  const copyEmail = () => {
    navigator.clipboard
      ?.writeText(profile.email)
      .then(() => {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      })
      .catch(() => {});
  };

  const copyPhone = () => {
    navigator.clipboard
      ?.writeText(profile.phone)
      .then(() => {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
      })
      .catch(() => {});
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="mx-auto max-w-5xl px-6 pb-16 pt-12">
      {/* Main Recruiter Action Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:border-blue-500/40 sm:p-12 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-blue-500/30">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {profile.footerEyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          Looking for a QA Engineer / SDET to strengthen your release quality?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {profile.aboutHook}
        </p>

        {/* Primary Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            {copiedEmail ? <Check className="h-4 w-4 shrink-0" /> : <Copy className="h-4 w-4 shrink-0" />}
            <span>{copiedEmail ? 'Email Copied!' : profile.email}</span>
          </button>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Mail className="h-4 w-4 shrink-0" />
            <span>Send Mail</span>
          </a>

          <a
            href="/resume"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/resume');
              }
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <FileText className="h-4 w-4 shrink-0" />
            <span>View Resume</span>
          </a>
        </div>

        {/* Location & Click-to-Call / Copy Phone */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span>{profile.location}</span>
          </span>

          <span className="hidden text-slate-300 sm:inline dark:text-slate-700">•</span>

          <span className="inline-flex items-center gap-1.5">
            <a
              href={`tel:${dialPhone}`}
              title="Call directly"
              className="inline-flex items-center gap-1 font-medium text-slate-700 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-blue-500" />
              <span>{profile.phone}</span>
            </a>
            <button
              type="button"
              onClick={copyPhone}
              title="Copy phone number"
              aria-label="Copy phone number"
              className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 transition hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-blue-400"
            >
              {copiedPhone ? (
                <>
                  <Check className="h-2.5 w-2.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                </>
              ) : (
                <Copy className="h-2.5 w-2.5" />
              )}
            </button>
          </span>
        </div>
      </div>

      {/* Bottom Footer Bar: Identity + Section Links + Social Icons + Back to Top */}
      <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 md:flex-row dark:border-slate-800/80 dark:text-slate-400">
        <p className="text-center md:text-left">
          © 2026 {profile.name} • {profile.role}
        </p>

        {/* Quick Section Navigation */}
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-4 font-medium">
          <a href="#approach" className="transition hover:text-blue-600 dark:hover:text-blue-400">
            Approach
          </a>
          <a href="#experience" className="transition hover:text-blue-600 dark:hover:text-blue-400">
            Experience
          </a>
          <a href="#projects" className="transition hover:text-blue-600 dark:hover:text-blue-400">
            Projects
          </a>
          <a href="#skills" className="transition hover:text-blue-600 dark:hover:text-blue-400">
            Skills
          </a>
        </nav>

        {/* Social Icon Buttons + Back to Top */}
        <div className="flex items-center gap-2">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub (keshanjal)"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
          </a>

          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
          </a>

          <a
            href={profile.socials.codolio}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Codolio (790+ DSA)"
            title="Codolio (790+ DSA)"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
          >
            <Code2 className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-1 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-slate-700 transition hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}