"use client";
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
export default function Marquee({ photos, duration = 75, variant = 'headshots' }: { photos: string[]; duration?: number; variant?: 'headshots' | 'lifestyle' }) {
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowRight') setSelected(i => i === null ? null : (i + 1) % photos.length);
      if (e.key === 'ArrowLeft') setSelected(i => i === null ? null : (i - 1 + photos.length) % photos.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [selected, photos.length]);
  if (!photos.length) return null;
  return <>
    <div className={`marquee-window ${variant}`} aria-label="Continuously scrolling model portfolio photos">
      <div className="marquee-track" style={{ '--duration': `${duration}s` } as React.CSSProperties}>
        {[0, 1].map(group => <div className="marquee-group" key={group} aria-hidden={group === 1 ? true : undefined}>
          {photos.map((src, i) => <button key={`${group}-${i}`} type="button" data-cursor="view" tabIndex={group === 1 ? -1 : 0} onClick={() => setSelected(i)} className="marquee-photo" aria-label={`View model photo ${i + 1}`}>
            <Image src={src} alt={`Fashion model photograph ${i + 1}`} fill sizes="(max-width: 640px) 190px, (max-width: 1024px) 260px, 350px" className="object-cover transition-transform duration-700 hover:scale-105" />
          </button>)}
        </div>)}
      </div>
    </div>
    {selected !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setSelected(null)}>
      <button type="button" className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close photo"><X /></button>
      <button type="button" className="lightbox-prev" onClick={e => { e.stopPropagation(); setSelected((selected - 1 + photos.length) % photos.length); }} aria-label="Previous photo"><ChevronLeft /></button>
      <div className="lightbox-photo" onClick={e => e.stopPropagation()}><Image src={photos[selected]} alt="Expanded model portfolio photo" fill sizes="90vw" className="object-contain" /></div>
      <button type="button" className="lightbox-next" onClick={e => { e.stopPropagation(); setSelected((selected + 1) % photos.length); }} aria-label="Next photo"><ChevronRight /></button>
    </div>}
  </>;
}
