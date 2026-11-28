import { useRef } from 'react';
import {
  ArrowLeft,
  Download,
  Printer,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ResumePage({ onNavigate }) {
  const iframeRef = useRef(null);
  const { profile } = portfolioData;
  const pdfSrc = `${profile.resumePath}#view=FitH`;

  const handleBack = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/');
    }
  };

  const handlePrint = () => {
    try {
      if (iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.focus();
        iframeRef.current.contentWindow.print();
        return;
      }
    } catch {
      // Fallback if browser restricts iframe print dialog
    }
    window.open(profile.resumePath, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900 dark:bg-[#0B0F19] dark:text-slate-100">
      {/* Top Action Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-[#0F172A]/95">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <a
              href="/"
              onClick={handleBack}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-200 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to portfolio</span>
            </a>

            {/* <span className="hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 sm:inline-flex dark:text-emerald-400">
              1-Page Official PDF
            </span> */}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumePath}
              download="Anjal_Kesarwani_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-navy px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>

            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              title="Open raw PDF in a new tab"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300 dark:hover:text-blue-400"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Full Tab</span>
            </a>
          </div>
        </div>
      </header>

      {/* Embedded Exact 1-Page LaTeX PDF */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-5 sm:px-6">
        <div className="flex-1 overflow-hidden rounded-xl border border-slate-300 bg-slate-800 shadow-xl dark:border-slate-800">
          <iframe
            ref={iframeRef}
            src={pdfSrc}
            title={`${profile.name} Resume`}
            className="h-[calc(100vh-105px)] min-h-[680px] w-full border-0"
          />
        </div>

        {/* Helpful fallback bar for mobile in-app browsers (e.g., LinkedIn mobile) */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600 sm:hidden dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-blue-500" />
            <span>Viewing on mobile?</span>
          </span>
          <a
            href={profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-600 underline dark:text-blue-400"
          >
            Tap to open full-screen PDF
          </a>
        </div>
      </main>
    </div>
  );
}