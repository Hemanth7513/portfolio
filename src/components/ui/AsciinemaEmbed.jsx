import React, { useEffect, useRef } from 'react';
import 'asciinema-player/dist/bundle/asciinema-player.css';

/**
 * Interactive Asciinema terminal recording player for CLI demos (lazy-loaded).
 */
export default function AsciinemaEmbed({ src, poster = 'npt:0:3.8' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    let cancelled = false;
    let player = null;

    import('asciinema-player').then((AsciinemaPlayer) => {
      if (cancelled || !el) return;
      player = AsciinemaPlayer.create(src, el, {
        fit: 'width',
        theme: 'monokai',
        autoPlay: false,
        loop: false,
        idleTimeLimit: 2,
        poster,
        terminalFontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
      });
    });

    return () => {
      cancelled = true;
      if (player && typeof player.dispose === 'function') {
        player.dispose();
      }
      el.innerHTML = '';
    };
  }, [src, poster]);

  return (
    <div
      ref={containerRef}
      className="asciinema-shell min-h-[150px] w-full overflow-hidden rounded-xl border border-black/15 bg-[#0d0e11]"
      aria-label="Interactive SteelBOX terminal recording"
    />
  );
}
