import { useState } from 'react';
import { CheckCircle2, Terminal, Cpu, ShieldCheck } from 'lucide-react';

const suites = {
  sdet: {
    command: 'run-suite --target=api,web,android --env=staging',
    summary: 'Test Suites: 3 passed, 3 total',
    status: '0 failed • Release Ready',
    runs: [
      {
        name: 'api/rest_endpoints_schema.test',
        detail: 'Postman/Newman • Status, Auth & Boundary',
        metric: 'PASS 0.84s',
      },
      {
        name: 'e2e/regression_smoke_suite.spec',
        detail: 'Web & Android • Critical user journeys',
        metric: 'PASS 2.15s',
      },
      {
        name: 'mobile/android_auth_flow.appium',
        detail: 'Appium • Core login & navigation flow',
        metric: 'PASS 3.42s',
      },
    ],
  },
  ai: {
    command: 'eval-rag --index=pgvector --llm=groq,ollama',
    summary: 'RAG Evals: 3/3 checks passed',
    status: 'Grounded • 0 Hallucinations',
    runs: [
      {
        name: 'rag/vector_cosine_retrieval.eval',
        detail: 'pgvector • Top-k=4 • Grounded context check',
        metric: '140ms',
      },
      {
        name: 'llm/groq_multilingual_summary.test',
        detail: 'Jina AI extraction + Groq inference',
        metric: '620ms',
      },
      {
        name: 'security/rbac_access_isolation.spec',
        detail: 'Admin / Manager / Employee role boundary',
        metric: 'VERIFIED',
      },
    ],
  },
};

export default function TerminalWidget() {
  const [mode, setMode] = useState('sdet');
  const active = suites[mode];

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-xl dark:border-slate-800 dark:bg-[#0F172A]">
      {/* Top Bar with Mode Switcher */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
        </div>

        <div className="flex items-center gap-1 rounded-md border border-slate-800 bg-slate-900 p-0.5 font-mono text-[11px]">
          <button
            onClick={() => setMode('sdet')}
            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 transition ${
              mode === 'sdet'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="h-3 w-3" />
            <span>SDET</span>
          </button>
          <button
            onClick={() => setMode('ai')}
            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 transition ${
              mode === 'ai'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="h-3 w-3" />
            <span>AI / RAG</span>
          </button>
        </div>
      </div>

      {/* Console Output */}
      <div className="space-y-3 p-4 font-mono text-xs">
        <div className="flex items-center gap-1.5 text-slate-400">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-blue-400" />
          <span className="min-w-0 truncate">
            <span className="text-emerald-400">$</span> {active.command}
          </span>
        </div>

        <div className="space-y-2.5 pt-1">
          {active.runs.map((item) => (
            <div
              key={item.name}
              className="flex items-start justify-between gap-2.5 rounded-lg border border-slate-800/80 bg-slate-900/90 px-3 py-2"
            >
              <div className="flex min-w-0 flex-1 items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <div className="min-w-0 flex-1">
                  <p className="min-w-0 truncate font-medium text-slate-100">{item.name}</p>
                  <p className="text-[11px] text-slate-400">{item.detail}</p>
                </div>
              </div>
              <span className="shrink-0 rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400">
                {item.metric}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 pt-2.5 text-[11px]">
          <span className="text-emerald-400">{active.summary}</span>
          <span className="text-slate-400">{active.status}</span>
        </div>
      </div>
    </div>
  );
}