import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Dual-track continuous marquee row with subtle scroll-driven horizontal drift.
 */
export default function Marquee({
  text,
  reverse = false,
  duration = 44,
  scrollX,
  className = '',
}) {
  const chunk = text.repeat(4);

  return (
    <motion.div className="flex w-max will-change-transform" style={scrollX ? { x: scrollX } : undefined}>
      <div
        className={cn(
          'flex whitespace-nowrap select-none text-[clamp(4.2rem,11.2vw,10rem)] font-bold lowercase leading-[0.95] tracking-[-0.045em] text-[#141413]/[0.036]',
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
