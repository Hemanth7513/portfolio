import React from 'react';
import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Scroll-drawn 1px editorial divider rule.
 */
export default function SectionRule() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, ease: EASE }}
      className="h-px w-full origin-left bg-[#e2ddd3]"
    />
  );
}
