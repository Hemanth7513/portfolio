import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Dual-track continuous marquee row with optional scroll-driven offset.
 */
export default function Marquee({
  text,
  reverse = false,
  duration = 38,
  scrollX,
  className = '',
}) {
  const chunk = text.repeat(4);

  return (
    <motion.div className="flex w-max will-change-transform" style={scrollX ? { x: scrollX } : undefined}>
      <div
        className={cn(
          'flex whitespace-nowrap select-none text-[clamp(4.2rem,11.5vw,10.5rem)] font-bold lowercase leading-[0.95] tracking-[-0.045em] text-[#0e0e10]/[0.042]',
          reverse ? 'animate-marquee-right' : 'animate-marquee-left',
          className
        )}
        style={{ animationDuration: `${duration}s` }}
      >
        <span>{chunk}</span>
        <span>{chunk}</span>
      </div>
    </motion.div>
  );
}
