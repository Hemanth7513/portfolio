import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Uilora-style masked editorial text reveal triggered on scroll or mount.
 */
export default function TextReveal({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}) {
  const words = text.split(' ');

  return (
    <Tag className={cn('inline-flex flex-wrap gap-x-[0.26em] gap-y-[0.06em]', className)}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-[0.04em]">
          <motion.span
            className="inline-block"
            initial={{ y: '108%', opacity: 0 }}
            animate={immediate ? { y: '0%', opacity: 1 } : undefined}
            whileInView={immediate ? undefined : { y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.65,
              delay: delay + idx * 0.045,
              ease: EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
