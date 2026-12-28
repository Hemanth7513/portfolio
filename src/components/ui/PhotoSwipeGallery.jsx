import React, { useEffect, useId } from 'react';
import PhotoSwipeLightbox from 'photoswipe/lightbox';
import 'photoswipe/style.css';
import { Expand } from 'lucide-react';

/**
 * PhotoSwipe-powered interactive screenshot gallery with zoom & keyboard navigation.
 */
export default function PhotoSwipeGallery({ items }) {
  const galleryId = useId().replace(/:/g, '');

  useEffect(() => {
    const lightbox = new PhotoSwipeLightbox({
      gallery: `#pswp-${galleryId}`,
      children: 'a',
      pswpModule: () => import('photoswipe'),
      bgOpacity: 0.92,
      padding: { top: 24, bottom: 24, left: 20, right: 20 },
    });
    lightbox.init();

    return () => {
      lightbox.destroy();
    };
  }, [galleryId]);

  return (
    <div id={`pswp-${galleryId}`} className="grid grid-cols-3 gap-2">
      {items.map((item) => (
        <a
          key={item.src}
          href={item.src}
          data-pswp-width={item.width}
          data-pswp-height={item.height}
          aria-label={`Open ${item.alt} in gallery`}
          className="group relative aspect-[16/10] overflow-hidden rounded-lg border border-[#e2ddd3] bg-[#141513] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]/60 focus-visible:ring-offset-2"
        >
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1.5 bottom-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#141413]/75 text-[#fcfbf8] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            <Expand size={11} />
          </span>
        </a>
      ))}
    </div>
  );
}
