import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, AlertTriangle, ShieldCheck } from 'lucide-react';
import { cn } from '../../lib/utils';

const EASE = [0.16, 1, 0.3, 1];

const MODES = [
  { id: 'self', label: 'Self-Audit (A+)' },
  { id: 'demo', label: 'Vulnerable Target (F)' },
  { id: 'sandbox', label: 'Rule Simulator' },
];

const INITIAL_RULES = [
  { id: 'jwt', label: 'No leaked service_role JWT', penalty: 40, enabled: true },
  { id: 'sourcemap', label: 'Source maps (.js.map) disabled', penalty: 25, enabled: true },
  { id: 'csp', label: 'Content-Security-Policy header', penalty: 12, enabled: true },
  { id: 'hsts', label: 'Strict-Transport-Security (HSTS)', penalty: 8, enabled: true },
];

function computeGrade(score) {
  if (score >= 95) return 'A+';
  if (score >= 85) return 'A';
  if (score >= 75) return 'B';
  if (score >= 60) return 'C';
  if (score >= 45) return 'D';
  return 'F';
}

/**
 * Interactive ShipSafe security hygiene simulator and live auditor launcher.
 */
export default function ShipSafeInteractiveDemo() {
  const [mode, setMode] = useState('self');
  const [rules, setRules] = useState(INITIAL_RULES);

  const toggleRule = (id) => {
    setRules((prev) =>
      prev.map((rule) => (rule.id === id ? { ...rule, enabled: !rule.enabled } : rule))
    );
  };

  const sandboxScore = rules.reduce(
    (acc, rule) => (rule.enabled ? acc : Math.max(0, acc - rule.penalty)),
    100
  );
  const sandboxGrade = computeGrade(sandboxScore);

  const viewScore = mode === 'self' ? 100 : mode === 'demo' ? 23 : sandboxScore;
  const viewGrade = mode === 'self' ? 'A+' : mode === 'demo' ? 'F' : sandboxGrade;
  const isHealthy = viewScore >= 85;

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-xl border border-[#2a2b27] bg-[#141513] p-4 text-[#f4f1ea] sm:p-5">
        {/* Top Interactive Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f4f1ea]/10 pb-3.5">
          <div className="flex items-center gap-2 font-mono text-xs text-[#fcfbf8]">
            <ShieldCheck
              size={15}
              aria-hidden="true"
              className={isHealthy ? 'text-emerald-400' : 'text-amber-300'}
            />
            <span translate="no">ShipSafe</span>
            <span className="text-[#a7a49a]">/ Hygiene Check</span>
          </div>

          <div
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums transition-colors ${
              isHealthy
                ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300'
                : 'border-amber-300/25 bg-amber-300/10 text-amber-200'
            }`}
          >
            Grade {viewGrade} · {viewScore}/100
          </div>
        </div>

        {/* Mode Tabs */}
        <div
          role="tablist"
          aria-label="ShipSafe interactive views"
          className="mt-3.5 flex flex-wrap gap-1.5"
        >
          {MODES.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  'relative cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60',
                  active ? 'text-[#141413]' : 'text-[#a7a49a] hover:text-[#f4f1ea]'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="shipsafe-demo-tab"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#f4f1ea]"
                  />
                )}
                <span className="relative z-10">{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Body */}
        <div className="mt-4 min-h-[168px]">
          <AnimatePresence mode="wait">
            {mode === 'self' && (
              <motion.div
                key="self"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="space-y-2 font-mono text-xs"
              >
                <div className="flex items-center justify-between rounded-lg border border-[#f4f1ea]/10 bg-black/30 px-3 py-2">
                  <span className="text-[#d6d2c7]">Target</span>
                  <span className="text-emerald-300">shipsafe-sooty.vercel.app</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[#f4f1ea]/10 bg-black/30 px-3 py-2">
                  <span className="text-[#a7a49a]">CSP + HSTS + X-Frame-Options</span>
                  <span className="text-emerald-300">PASS</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[#f4f1ea]/10 bg-black/30 px-3 py-2">
                  <span className="text-[#a7a49a]">Secret Entropy &amp; Source Maps</span>
                  <span className="text-emerald-300">CLEAN</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[#f4f1ea]/10 bg-black/30 px-3 py-2">
                  <span className="text-[#a7a49a]">RFC 6890 / 1918 SSRF Guard</span>
                  <span className="text-emerald-300">ENFORCED</span>
                </div>
              </motion.div>
            )}

            {mode === 'demo' && (
              <motion.div
                key="demo"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="space-y-2 font-mono text-xs"
              >
                <div className="flex items-center justify-between rounded-lg border border-amber-300/20 bg-amber-300/[0.06] px-3 py-2">
                  <span className="truncate text-[#f4f1ea]">Supabase service_role JWT</span>
                  <span className="shrink-0 text-amber-200">-40 pts</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-amber-300/20 bg-amber-300/[0.06] px-3 py-2">
                  <span className="truncate text-[#f4f1ea]">Exposed app-bundle.js.map</span>
                  <span className="shrink-0 text-amber-200">-25 pts</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[#f4f1ea]/10 bg-black/30 px-3 py-2">
                  <span className="truncate text-[#a7a49a]">Missing CSP Header</span>
                  <span className="shrink-0 text-amber-200">-12 pts</span>
                </div>
                <a
                  href="https://shipsafe-sooty.vercel.app/demo-target"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pt-1 text-[11px] text-[#d6d2c7] underline-offset-4 hover:text-[#fcfbf8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60"
                >
                  <span>Inspect live /demo-target payload</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </motion.div>
            )}

            {mode === 'sandbox' && (
              <motion.div
                key="sandbox"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="space-y-1.5"
              >
                <p className="mb-2 text-[11px] text-[#a7a49a]">
                  Toggle controls to simulate ShipSafe&apos;s scoring engine:
                </p>
                {rules.map((rule) => (
                  <button
                    key={rule.id}
                    type="button"
                    onClick={() => toggleRule(rule.id)}
                    aria-pressed={rule.enabled}
                    className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-[#f4f1ea]/10 bg-black/30 px-3 py-2 text-left font-mono text-xs transition-colors hover:border-[#f4f1ea]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60 active:scale-[0.99]"
                  >
                    <span className="flex items-center gap-2 text-[#e5e1d6]">
                      {rule.enabled ? (
                        <Check size={13} aria-hidden="true" className="text-emerald-400" />
                      ) : (
                        <AlertTriangle size={13} aria-hidden="true" className="text-amber-300" />
                      )}
                      <span>{rule.label}</span>
                    </span>
                    <span
                      className={cn(
                        'text-[11px] tabular-nums',
                        rule.enabled ? 'text-emerald-300' : 'text-amber-200'
                      )}
                    >
                      {rule.enabled ? 'OK' : `-${rule.penalty}`}
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <p className="text-xs text-[#6e6b62]">
        Interactive preview of ShipSafe&apos;s passive scoring rules — run a live scan via the app
        link.
      </p>
    </div>
  );
}
