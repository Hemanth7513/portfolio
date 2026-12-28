import React, { useEffect, useId } from 'react';
import PhotoSwipeLightbox from 'photoswipe/lightbox';
import 'photoswipe/style.css';
import { Expand } from 'lucide-react';

/**
 * PhotoSwipe-powered real screenshot showcase for ShipSafe.
 */
export default function ShipSafeShowcase({ items }) {
  const galleryId = useId().replace(/:/g, '');
  const [primary, ...secondary] = items;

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
    <div id={`pswp-${galleryId}`} className="flex flex-col gap-2.5">
      <a
        href={primary.src}
        data-pswp-width={primary.width}
        data-pswp-height={primary.height}
        aria-label={`Open ${primary.alt} in full-screen gallery`}
        className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#e2ddd3] bg-[#141513] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] focus-visible:ring-offset-2"
      >
        <img
          src={primary.src}
          alt={primary.alt}
          width={primary.width}
          height={primary.height}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
        <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#141413]/85 px-2.5 py-1 text-[11px] font-medium text-[#fcfbf8] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <Expand size={11} aria-hidden="true" />
          <span>Inspect</span>
        </span>
      </a>

      {secondary.length > 0 && (
        <div className="grid grid-cols-2 gap-2.5">
          {secondary.map((item) => (
            <a
              key={item.src}
              href={item.src}
              data-pswp-width={item.width}
              data-pswp-height={item.height}
              aria-label={`Open ${item.alt} in gallery`}
              className="group relative aspect-[16/9] overflow-hidden rounded-lg border border-[#e2ddd3] bg-[#141513] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] focus-visible:ring-offset-2"
            >
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
