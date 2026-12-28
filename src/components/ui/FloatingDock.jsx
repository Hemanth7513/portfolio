import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command as CommandIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Floating glassmorphic navigation dock with Cmd+K command palette trigger.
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
          transition={{ duration: 0.35, ease: EASE }}
          aria-label="Primary Navigation"
          className={cn(
            'pointer-events-auto flex flex-col overflow-hidden border border-[#f4f1ea]/12 bg-[#141413]/92 text-[#f4f1ea] shadow-[0_18px_45px_-14px_rgba(20,20,19,0.35)] backdrop-blur-xl transition-[border-radius,width,padding] duration-300',
            menuOpen
              ? 'w-[min(92vw,26rem)] rounded-2xl px-4 py-3.5'
              : 'w-[min(92vw,25.5rem)] rounded-full px-3 py-1.5 pl-4'
          )}
        >
          <div className="flex w-full items-center justify-between gap-2">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('hero');
              }}
              className="flex items-center gap-2 rounded-full text-sm font-semibold tracking-tight text-[#f4f1ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.18)]"
              />
              <span translate="no">[hemanth]</span>
            </a>

            <div className="flex items-center gap-1.5">
              <span className="hidden rounded-full bg-[#f4f1ea]/[0.08] px-2.5 py-0.5 text-[11px] text-[#f4f1ea]/75 sm:inline-block">
                {activeLabel}
              </span>

              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open Command Menu (Ctrl+K)"
                title="Command Menu (Ctrl+K)"
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#f4f1ea]/12 bg-[#f4f1ea]/[0.07] px-2 py-1 font-mono text-[10px] text-[#f4f1ea]/80 transition-[background-color,color] hover:bg-[#f4f1ea]/[0.15] hover:text-[#f4f1ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60"
              >
                <CommandIcon size={11} aria-hidden="true" />
                <span>K</span>
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="nav-dock-links"
                className="cursor-pointer rounded-full border border-[#f4f1ea]/12 bg-[#f4f1ea]/10 px-3 py-1 text-xs font-medium text-[#f4f1ea] transition-[background-color,transform] hover:bg-[#f4f1ea]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60 active:scale-95"
              >
                {menuOpen ? 'Close' : 'Menu'}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="nav-dock-links"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="mt-3 flex flex-col gap-1 border-t border-[#f4f1ea]/12 pt-3"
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
            className="fixed inset-0 z-[999] bg-[#f4f1ea]/65 backdrop-blur-md"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
}
