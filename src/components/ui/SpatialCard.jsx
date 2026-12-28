import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '../../lib/utils';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Elevated Option 1 ivory surface with restrained 3D pointer tilt and scroll settle.
 */
export default function SpatialCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [2.6, -2.6]), {
    stiffness: 160,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-2.6, 2.6]), {
    stiffness: 160,
    damping: 26,
  });

  const handlePointerMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div style={{ perspective: 1200 }}>
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        initial={{ y: 14, rotateX: 3 }}
        whileInView={{ y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.6, ease: EASE }}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={cn(
          'rounded-2xl border border-[#d4cdc0] bg-[#fcfbf8]/95 shadow-[0_18px_42px_-24px_rgba(20,20,19,0.22)] backdrop-blur-[2px] transition-[border-color,box-shadow] duration-300 hover:border-[#b9b0a0] hover:shadow-[0_26px_54px_-24px_rgba(20,20,19,0.28)]',
          className
        )}
      >
        <div style={{ transform: 'translateZ(10px)', transformStyle: 'preserve-3d' }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
