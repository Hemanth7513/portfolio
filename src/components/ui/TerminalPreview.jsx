import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import AsciinemaEmbed from './AsciinemaEmbed';
import PhotoSwipeGallery from './PhotoSwipeGallery';

/**
 * Interactive project preview combining telemetry tabs, Asciinema CLI cast, and PhotoSwipe gallery.
 */
export default function TerminalPreview({ project }) {
  const { preview, isLive } = project;
  const [activeTab, setActiveTab] = useState(0);
  const Icon = preview.icon;
  const currentTab = preview.tabs[activeTab];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative flex min-h-[252px] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#2a2b27] bg-[#141513] p-4 text-[#f4f1ea] sm:p-5">
        {/* Top Chrome + Interactive Tabs */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-[#a7a49a]">
            <div className="flex shrink-0 gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#f4f1ea]/20" />
              <span className="h-2 w-2 rounded-full bg-[#f4f1ea]/20" />
              <span className="h-2 w-2 rounded-full bg-[#f4f1ea]/20" />
            </div>
            <span className="truncate">{preview.domain}</span>
          </div>

          <div
            role="tablist"
            aria-label={`${project.title} preview views`}
            className="flex items-center gap-1 rounded-full border border-[#f4f1ea]/12 bg-[#f4f1ea]/[0.04] p-0.5"
          >
            {preview.tabs.map((tab, idx) => {
              const selected = idx === activeTab;
              return (
                <button
                  key={tab.label}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={cn(
                    'relative cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[10px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60',
                    selected ? 'text-[#141413]' : 'text-[#a7a49a] hover:text-[#f4f1ea]'
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId={`term-tab-${project.id}`}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#f4f1ea]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main View Area */}
        <div className="relative z-10 my-auto py-3">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-medium text-[#fcfbf8] sm:text-base">
              <Icon
                size={17}
                strokeWidth={1.9}
                aria-hidden="true"
                className={isLive ? 'text-emerald-400' : 'text-amber-300'}
              />
              <span translate="no">{project.title}</span>
            </div>
            <span
              className={cn(
                'rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide',
                isLive
                  ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300'
                  : 'border-amber-300/25 bg-amber-300/10 text-amber-200'
              )}
            >
              {preview.badge}
            </span>
          </div>

          <AnimatePresence mode="wait">
            {currentTab.castSrc ? (
              <motion.div
                key={currentTab.label}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.18 }}
              >
                <AsciinemaEmbed src={currentTab.castSrc} />
              </motion.div>
            ) : (
              <motion.div
                key={currentTab.label}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.18 }}
                className="space-y-1.5 rounded-lg border border-[#f4f1ea]/10 bg-black/35 p-2.5 font-mono text-[11px]"
              >
                {currentTab.lines.map((line) => (
                  <div key={line.label} className="flex items-center justify-between gap-3">
                    <span className="truncate text-[#a7a49a]">{line.label}</span>
                    <span className={line.ok ? 'text-emerald-300' : 'text-amber-200'}>
                      {line.status}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Chips */}
        <div className="relative z-10 flex flex-wrap gap-1.5">
          {preview.checks.map((check) => (
            <span
              key={check}
              className="rounded-md border border-[#f4f1ea]/10 bg-[#f4f1ea]/[0.05] px-2 py-0.5 font-mono text-[10px] text-[#d6d2c7]"
            >
              {check}
            </span>
          ))}
        </div>
      </div>

      {preview.gallery ? (
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[10px] tracking-wider text-[#525049] uppercase">
            Screenshots · Click to Zoom
          </span>
          <PhotoSwipeGallery items={preview.gallery} />
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-lg border border-[#e2ddd3] bg-[#f4f1ea]/70 px-3 py-2 font-mono text-[10px] text-[#525049]">
          <span>Interactive CLI Recording</span>
          <span>Press Play Above</span>
        </div>
      )}
    </div>
  );
}
