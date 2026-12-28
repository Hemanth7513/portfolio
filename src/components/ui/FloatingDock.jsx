import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command as CommandIcon, Menu, X } from 'lucide-react';
import { cn } from '../../lib/utils';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Responsive floating navigation bar with inline desktop links, active sliding pill,
 * Cmd+K command trigger, and mobile drawer.
 */
export default function FloatingDock({
  navItems,
  activeSection,
  menuOpen,
  setMenuOpen,
  onNavigate,
  onOpenCommand,
}) {
  const activeLabel = navItems.find((n) => n.id === activeSection)?.label || 'Home';

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, setMenuOpen]);

  return (
    <>
      <div className="pointer-events-none fixed top-4 left-1/2 z-[1000] flex w-full -translate-x-1/2 flex-col items-center px-4">
        <motion.nav
          layout
          transition={{ duration: 0.3, ease: EASE }}
          aria-label="Primary Navigation"
          className={cn(
            'pointer-events-auto flex flex-col overflow-hidden border border-[#f4f1ea]/12 bg-[#141413]/92 text-[#f4f1ea] shadow-[0_18px_45px_-14px_rgba(20,20,19,0.35)] backdrop-blur-xl transition-[border-radius,padding] duration-300',
            menuOpen
              ? 'w-[min(94vw,26rem)] rounded-2xl p-3.5 md:w-auto md:max-w-[calc(100vw-2rem)] md:rounded-full md:px-3 md:py-1.5'
              : 'w-[min(94vw,24rem)] rounded-full px-3 py-1.5 pl-4 md:w-auto md:max-w-[calc(100vw-2rem)]'
          )}
        >
          <div className="flex w-full items-center justify-between gap-3 md:gap-4">
            {/* Brand */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('hero');
              }}
              className="flex shrink-0 items-center gap-2 rounded-full px-1 py-1 text-sm font-semibold tracking-tight text-[#f4f1ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.18)]"
              />
              <span translate="no">[hemanth]</span>
            </a>

            {/* Desktop Inline Links */}
            <div className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className={cn(
                      'relative whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60',
                      isActive ? 'text-[#fcfbf8]' : 'text-[#f4f1ea]/65 hover:text-[#f4f1ea]'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#f4f1ea]/14"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="rounded-full bg-[#f4f1ea]/[0.08] px-2.5 py-0.5 text-[11px] text-[#f4f1ea]/75 md:hidden">
                {activeLabel}
              </span>

              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open Command Menu (Ctrl+K)"
                title="Command Menu (Ctrl+K)"
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#f4f1ea]/12 bg-[#f4f1ea]/[0.07] px-2.5 py-1 font-mono text-[10px] text-[#f4f1ea]/80 transition-[background-color,color] hover:bg-[#f4f1ea]/[0.15] hover:text-[#f4f1ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60"
              >
                <CommandIcon size={11} aria-hidden="true" />
                <span>K</span>
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="nav-mobile-links"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f4f1ea]/12 bg-[#f4f1ea]/10 px-3 py-1 text-xs font-medium text-[#f4f1ea] transition-[background-color,transform] hover:bg-[#f4f1ea]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60 active:scale-95 md:hidden"
              >
                {menuOpen ? (
                  <X size={13} aria-hidden="true" />
                ) : (
                  <Menu size={13} aria-hidden="true" />
                )}
                <span>{menuOpen ? 'Close' : 'Menu'}</span>
              </button>
            </div>
          </div>

          {/* Mobile Drawer Links */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="nav-mobile-links"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="mt-3 flex flex-col gap-1 border-t border-[#f4f1ea]/12 pt-3 md:hidden"
              >
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.id);
                      }}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-2.5 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60',
                        isActive
                          ? 'bg-[#f4f1ea]/12 text-[#f4f1ea]'
                          : 'text-[#f4f1ea]/70 hover:bg-[#f4f1ea]/[0.06] hover:text-[#f4f1ea]'
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-[#f4f1ea]/45 tabular-nums">
                          {item.index}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-dot"
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                        />
                      )}
                    </a>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[999] bg-[#f4f1ea]/65 backdrop-blur-md md:hidden"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
}
