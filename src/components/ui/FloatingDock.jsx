import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '../../lib/utils';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Scroll-aware floating navigation bar with active sliding pill and accessible mobile drawer.
 */
export default function FloatingDock({
  navItems,
  activeSection,
  menuOpen,
  setMenuOpen,
  onNavigate,
}) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const toggleBtnRef = useRef(null);
  const firstMobileLinkRef = useRef(null);
  const activeLabel = navItems.find((n) => n.id === activeSection)?.label || 'Home';

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const isPastHero = latest > 72;
    if (isPastHero !== scrolled) {
      setScrolled(isPastHero);
    }
  });

  useEffect(() => {
    if (!menuOpen) return undefined;
    const focusTimer = setTimeout(() => {
      firstMobileLinkRef.current?.focus();
    }, 60);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, setMenuOpen]);

  return (
    <>
      <div className="pointer-events-none fixed top-4 left-1/2 z-[1000] flex w-full -translate-x-1/2 flex-col items-center px-4">
        <motion.nav
          layout
          transition={{ duration: 0.28, ease: EASE }}
          aria-label="Primary Navigation"
          className={cn(
            'pointer-events-auto flex flex-col overflow-hidden border bg-[#141413]/95 text-[#f4f1ea] backdrop-blur-md transition-[border-radius,padding,border-color,box-shadow] duration-300',
            scrolled
              ? 'border-[#f4f1ea]/16 shadow-[0_18px_42px_-14px_rgba(20,20,19,0.42)]'
              : 'border-[#f4f1ea]/10 shadow-[0_10px_28px_-14px_rgba(20,20,19,0.24)]',
            menuOpen
              ? 'w-[min(94vw,24rem)] rounded-2xl p-3.5 md:w-auto md:rounded-full md:px-3 md:py-1.5'
              : 'w-[min(94vw,22rem)] rounded-full px-3 py-1.5 pl-4 md:w-auto'
          )}
        >
          <div className="flex w-full items-center justify-between gap-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('hero');
              }}
              className="shrink-0 rounded-full px-1 py-1 text-sm font-semibold tracking-tight text-[#f4f1ea] transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60"
            >
              <span translate="no">Hemanth</span>
            </a>

            <div className="hidden items-center gap-1 md:flex">
              {navItems
                .filter((item) => item.id !== 'hero')
                .map((item) => {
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

            <div className="flex shrink-0 items-center gap-2 md:hidden">
              <span className="text-xs text-[#f4f1ea]/65">{activeLabel}</span>
              <button
                ref={toggleBtnRef}
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="nav-mobile-links"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f4f1ea]/15 bg-[#f4f1ea]/10 px-3 py-1 text-xs font-medium text-[#f4f1ea] transition-colors hover:bg-[#f4f1ea]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]/60 active:scale-95"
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
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      ref={idx === 0 ? firstMobileLinkRef : undefined}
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
                      <span>{item.label}</span>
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
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[999] bg-[#f4f1ea]/60 backdrop-blur-sm md:hidden"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
}
