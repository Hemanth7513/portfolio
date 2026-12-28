import React, { useEffect, useRef } from 'react';
import { Command } from 'cmdk';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Copy, Hash, Mail, ShieldAlert } from 'lucide-react';

/**
 * cmdk-powered Command Palette (Cmd+K / Ctrl+K) with focus restoration.
 */
export default function CommandMenu({
  open,
  onOpenChange,
  navItems,
  onNavigate,
  onCopyEmail,
}) {
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement;
    } else if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const runAction = (fn) => {
    onOpenChange(false);
    fn();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[1200] flex items-start justify-center overscroll-contain bg-[#141413]/40 px-4 pt-[14vh] backdrop-blur-sm"
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#e2ddd3] bg-[#fcfbf8] shadow-2xl"
          >
            <Command label="Portfolio Command Menu" className="w-full">
              <div className="flex items-center border-b border-[#e2ddd3] px-4">
                <Command.Input
                  autoFocus
                  placeholder="Jump to section, open ShipSafe, or copy email…"
                  className="h-12 w-full bg-transparent text-sm text-[#141413] focus-visible:outline-none placeholder:text-[#7c786e]"
                />
                <kbd className="rounded-md border border-[#e2ddd3] bg-[#f4f1ea] px-1.5 py-0.5 font-mono text-[10px] text-[#525049]">
                  ESC
                </kbd>
              </div>

              <Command.List className="max-h-72 overflow-y-auto overscroll-contain p-2">
                <Command.Empty className="py-8 text-center text-sm text-[#525049]">
                  No matching commands found.
                </Command.Empty>

                <Command.Group
                  heading="Sections"
                  className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#7c786e]"
                >
                  {navItems.map((item) => (
                    <Command.Item
                      key={item.id}
                      value={`${item.index} ${item.label}`}
                      onSelect={() => runAction(() => onNavigate(item.id))}
                      className="mt-0.5 flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[#383631] aria-selected:bg-[#141413] aria-selected:text-[#fcfbf8]"
                    >
                      <span className="flex items-center gap-2.5">
                        <Hash size={14} aria-hidden="true" className="opacity-60" />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono text-[11px] tabular-nums opacity-60">
                        {item.index}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="Projects & Links"
                  className="mt-1 px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#7c786e]"
                >
                  <Command.Item
                    value="ShipSafe Live Demo Security Auditor"
                    onSelect={() =>
                      runAction(() =>
                        window.open(
                          'https://shipsafe-sooty.vercel.app/',
                          '_blank',
                          'noopener,noreferrer'
                        )
                      )
                    }
                    className="mt-0.5 flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[#383631] aria-selected:bg-[#141413] aria-selected:text-[#fcfbf8]"
                  >
                    <span className="flex items-center gap-2.5">
                      <ShieldAlert size={14} aria-hidden="true" className="text-[#166534]" />
                      <span>Open ShipSafe Live App</span>
                    </span>
                    <ArrowUpRight size={14} aria-hidden="true" className="opacity-60" />
                  </Command.Item>

                  <Command.Item
                    value="GitHub Hemanth7513"
                    onSelect={() =>
                      runAction(() =>
                        window.open('https://github.com/Hemanth7513', '_blank', 'noopener,noreferrer')
                      )
                    }
                    className="mt-0.5 flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[#383631] aria-selected:bg-[#141413] aria-selected:text-[#fcfbf8]"
                  >
                    <span className="flex items-center gap-2.5">
                      <ArrowUpRight size={14} aria-hidden="true" className="opacity-60" />
                      <span>GitHub Profile</span>
                    </span>
                    <span className="font-mono text-[11px] opacity-60">@Hemanth7513</span>
                  </Command.Item>

                  <Command.Item
                    value="Copy Email hemaxtth@gmail.com"
                    onSelect={() => runAction(onCopyEmail)}
                    className="mt-0.5 flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[#383631] aria-selected:bg-[#141413] aria-selected:text-[#fcfbf8]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Copy size={14} aria-hidden="true" className="opacity-60" />
                      <span>Copy Email Address</span>
                    </span>
                    <span className="font-mono text-[11px] opacity-60">hemaxtth@gmail.com</span>
                  </Command.Item>

                  <Command.Item
                    value="Send Email Mailto"
                    onSelect={() =>
                      runAction(() => {
                        window.location.href = 'mailto:hemaxtth@gmail.com';
                      })
                    }
                    className="mt-0.5 flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[#383631] aria-selected:bg-[#141413] aria-selected:text-[#fcfbf8]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Mail size={14} aria-hidden="true" className="opacity-60" />
                      <span>Compose Email</span>
                    </span>
                    <ArrowUpRight size={14} aria-hidden="true" className="opacity-60" />
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
