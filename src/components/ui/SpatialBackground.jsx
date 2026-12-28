import React, { useEffect, useRef } from 'react';
import { useScroll, useSpring } from 'framer-motion';

/**
 * 3D perspective architectural wireframe plane coupled to scroll depth and pointer orbit.
 */
export default function SpatialBackground() {
  const canvasRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.0005,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const COLS = 20;
    const ROWS = 16;
    const SPACING = 1.45;

    const draw = (timeSec) => {
      const scroll = smoothScroll.get();
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Subtle warm sandstone atmospheric horizon gradient
      const horizon = ctx.createRadialGradient(
        width * (0.52 + pointer.x * 0.06),
        height * (0.34 - scroll * 0.14),
        40,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.78
      );
      horizon.addColorStop(0, 'rgba(252, 251, 248, 0.55)');
      horizon.addColorStop(0.55, 'rgba(234, 229, 218, 0.15)');
      horizon.addColorStop(1, 'rgba(212, 205, 192, 0.25)');
      ctx.fillStyle = horizon;
      ctx.fillRect(0, 0, width, height);

      // Camera parameters driven by scroll + pointer orbit
      const yaw = pointer.x * 0.09 + (scroll - 0.5) * 0.14;
      const pitch = 0.58 + pointer.y * 0.05 + scroll * 0.22;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const fov = Math.min(width, height) * 0.92;
      const camZ = 14.5 - scroll * 3.2;
      const zTravel = scroll * 5.2;

      const project = (gx, gz) => {
        const wave =
          Math.sin(gx * 0.55 + timeSec * 0.35) * 0.36 +
          Math.cos((gz - zTravel) * 0.6 + timeSec * 0.28) * 0.36;

        const wx = gx;
        const wy = wave - 2.35;
        const wz = gz;

        // Rotate around Y (yaw)
        const rx = wx * cosY - wz * sinY;
        const rz1 = wx * sinY + wz * cosY;

        // Rotate around X (pitch)
        const ry = wy * cosP - rz1 * sinP;
        const rz = wy * sinP + rz1 * cosP + camZ;

        if (rz <= 0.8) return null;
        const scale = fov / rz;
        return {
          x: width * 0.5 + rx * scale,
          y: height * 0.64 - ry * scale,
          depth: rz,
        };
      };

      const pts = [];
      for (let r = 0; r < ROWS; r++) {
        const row = [];
        const gz = (r - ROWS * 0.45) * SPACING;
        for (let c = 0; c < COLS; c++) {
          const gx = (c - (COLS - 1) * 0.5) * SPACING;
          row.push(project(gx, gz));
        }
        pts.push(row);
      }

      // Draw longitudinal + latitudinal wireframe lines with smooth depth fade
      ctx.lineWidth = 1;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const p = pts[r][c];
          if (!p) continue;

          const alpha = Math.max(0, Math.min(0.14, 0.22 - (p.depth - 8) * 0.008));
          if (alpha <= 0.005) continue;

          if (c + 1 < COLS && pts[r][c + 1]) {
            const pRight = pts[r][c + 1];
            ctx.strokeStyle = `rgba(20, 20, 19, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pRight.x, pRight.y);
            ctx.stroke();
          }

          if (r + 1 < ROWS && pts[r + 1][c]) {
            const pDown = pts[r + 1][c];
            ctx.strokeStyle = `rgba(20, 20, 19, ${(alpha * 0.85).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pDown.x, pDown.y);
            ctx.stroke();
          }

          // Subtle pine accent intersection nodes on foreground grid
          if (r % 3 === 0 && c % 3 === 0 && p.depth < 18) {
            ctx.fillStyle = `rgba(22, 101, 52, ${(alpha * 1.65).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);
    if (!prefersReduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      const loop = (ms) => {
        draw(ms * 0.001);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    } else {
      draw(0);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [smoothScroll]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
