import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Interactive dark telemetry console preview for security projects.
 */
export default function TerminalPreview({ project }) {
  const { preview, isLive } = project;
  const [activeTab, setActiveTab] = useState(0);
  const Icon = preview.icon;
  const currentTab = preview.tabs[activeTab];

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-black/10 bg-[#0d0e11] p-4 text-zinc-100 sm:p-5">
      {/* Subtle radial spotlight */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -top-12 left-1/2 h-48 w-80 -translate-x-1/2 rounded-full blur-3xl transition-transform duration-500 group-hover:scale-110',
          isLive ? 'bg-emerald-500/20' : 'bg-amber-500/15'
        )}
      />

      {/* Top Chrome + Interactive Tabs */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <span className="truncate">{preview.domain}</span>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-0.5">
          {preview.tabs.map((tab, idx) => {
            const selected = idx === activeTab;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={cn(
                  'relative cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[10px] transition-colors',
                  selected ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
                )}
              >
                {selected && (
                  <motion.span
                    layoutId={`term-tab-${project.id}`}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-zinc-100"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Status Output */}
      <div className="relative z-10 my-auto py-3">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-medium text-white sm:text-base">
            <Icon size={17} strokeWidth={1.9} className={isLive ? 'text-emerald-400' : 'text-amber-400'} />
            <span>{project.title}</span>
          </div>
          <span
            className={cn(
              'rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide',
              isLive
                ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                : 'border-amber-500/30 bg-amber-500/15 text-amber-300'
            )}
          >
            {preview.badge}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-1.5 rounded-lg border border-white/[0.08] bg-black/40 p-2.5 font-mono text-[11px]"
          >
            {currentTab.lines.map((line) => (
              <div key={line.label} className="flex items-center justify-between gap-3">
                <span className="truncate text-zinc-400">{line.label}</span>
                <span className={line.ok ? 'text-emerald-400' : 'text-amber-300'}>{line.status}</span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Chips */}
      <div className="relative z-10 flex flex-wrap gap-1.5">
        {preview.checks.map((check) => (
          <span
            key={check}
            className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
          >
            {check}
          </span>
        ))}
      </div>
    </div>
  );
}
