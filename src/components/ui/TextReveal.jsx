import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Editorial text reveal: masked word slide on hero mount, unclipped gentle lift on scroll.
 */
export default function TextReveal({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}) {
  const words = text.split(' ');

  if (!immediate) {
    return (
      <motion.div
        initial={{ y: 10 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.55, delay, ease: EASE }}
      >
        <Tag className={className}>{text}</Tag>
      </motion.div>
    );
  }

  return (
    <Tag className={cn('inline-flex flex-wrap gap-x-[0.26em] gap-y-[0.06em]', className)}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-[0.06em]">
          <motion.span
            className="inline-block"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: delay + idx * 0.04,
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
