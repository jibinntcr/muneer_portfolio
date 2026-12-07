'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { MediaItem } from '@/data/siteData';

interface GalleryGridProps {
  items: MediaItem[];
  showDescription?: boolean;
}

export const GalleryGrid: React.FC<GalleryGridProps> = ({
  items,
  showDescription = false,
}) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    setLightboxIdx(null);
  }, [items]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((p) => (p === null ? 0 : (p + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((p) => (p === null ? 0 : (p - 1 + items.length) % items.length));
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, items.length]);

  return (
    <>
      <div className="grid-3">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className="gallery-card"
            onClick={() => setLightboxIdx(idx)}
            aria-label={`View photo: ${item.title}`}
          >
            <div className="gallery-card-img">
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                style={{ objectPosition: item.objectPosition }}
              />
              <div className="gallery-hover-overlay" aria-hidden="true">
                <span className="gallery-hover-title">{item.title}</span>
                <span className="gallery-hover-icon">
                  <Expand size={15} />
                </span>
              </div>
            </div>
            <div className="gallery-card-meta">
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)' }}>
                {item.category} &bull; {item.location}
              </div>
              <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-main)' }}>
                {item.title}
              </div>
              {showDescription && (
                <p style={{ fontSize: '0.86rem', color: 'var(--text-body)', marginTop: '0.15rem' }}>
                  {item.description}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      {lightboxIdx !== null && items[lightboxIdx] && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={items[lightboxIdx].title}
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            className="lightbox-btn"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close"
            style={{ position: 'fixed', top: '1.25rem', right: '1.25rem', zIndex: 10 }}
          >
            <X size={20} />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
                }}
                aria-label="Previous"
                style={{
                  position: 'fixed',
                  left: '1.25rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 10,
                }}
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                className="lightbox-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % items.length);
                }}
                aria-label="Next"
                style={{
                  position: 'fixed',
                  right: '1.25rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 10,
                }}
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '940px',
              width: '100%',
              background: '#ffffff',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <div
              style={{
                background: '#0b192c',
                display: 'flex',
                justifyContent: 'center',
                maxHeight: '72vh',
              }}
            >
              <img
                src={items[lightboxIdx].src}
                alt={items[lightboxIdx].title}
                style={{ maxHeight: '72vh', width: 'auto', objectFit: 'contain' }}
              />
            </div>
            <div
              style={{
                padding: '1.25rem 1.5rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '1rem',
              }}
            >
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>
                  {items[lightboxIdx].category} &bull; {items[lightboxIdx].location}
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.18rem', marginTop: '0.15rem' }}>
                  {items[lightboxIdx].title}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-body)', marginTop: '0.2rem' }}>
                  {items[lightboxIdx].description}
                </p>
              </div>
              <span
                style={{
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  whiteSpace: 'nowrap',
                }}
              >
                {lightboxIdx + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
