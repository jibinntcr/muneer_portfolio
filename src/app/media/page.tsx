'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { siteData } from '@/data/siteData';

export default function MediaPage() {
  const [selected, setSelected] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const categories = ['All', 'Speaking', 'Business', 'Dubai & GITEX', 'Community'];
  const filtered =
    selected === 'All'
      ? siteData.media
      : siteData.media.filter((item) => item.category === selected);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((p) => (p === null ? 0 : (p + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((p) => (p === null ? 0 : (p - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <div style={{ maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <span className="pill-tag">Photo Gallery</span>
            <h1 className="h1-hero">Moments &amp; Engagements</h1>
            <p className="text-lead">
              Real highlights from MSME AI clinics, SBI sessions, KSUM, BNI chapter meetings,
              Infinio Technology Solutions, and GITEX GLOBAL Dubai.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2rem' }}>
            {categories.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelected(cat);
                    setLightboxIdx(null);
                  }}
                  className={active ? 'btn btn-primary' : 'btn btn-outline'}
                  style={{ padding: '0.58rem 1.2rem', fontSize: '0.86rem' }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid-3">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="gallery-card"
                onClick={() => setLightboxIdx(idx)}
              >
                <div className="gallery-card-img">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    style={{ objectPosition: item.objectPosition }}
                  />
                </div>
                <div style={{ padding: '1.15rem 1.25rem' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.25rem' }}>
                    {item.category} &bull; {item.location}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.25rem' }}>
                    {item.title}
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-body)' }}>{item.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxIdx !== null && filtered[lightboxIdx] && (
        <div className="lightbox-overlay" onClick={() => setLightboxIdx(null)}>
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close"
            style={{
              position: 'fixed',
              top: '1.25rem',
              right: '1.25rem',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: '#ffffff',
              color: 'var(--text-main)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
            }}
            aria-label="Previous"
            style={{
              position: 'fixed',
              left: '1.25rem',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: '#ffffff',
              color: 'var(--text-main)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <ChevronLeft size={20} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '940px',
              width: '100%',
              background: '#ffffff',
              borderRadius: '20px',
              overflow: 'hidden',
            }}
          >
            <div style={{ background: '#0f172a', display: 'flex', justifyContent: 'center', maxHeight: '72vh' }}>
              <img
                src={filtered[lightboxIdx].src}
                alt={filtered[lightboxIdx].title}
                style={{ maxHeight: '72vh', width: 'auto', objectFit: 'contain' }}
              />
            </div>
            <div style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>
                  {filtered[lightboxIdx].category} &bull; {filtered[lightboxIdx].location}
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.2rem' }}>{filtered[lightboxIdx].title}</div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-body)', marginTop: '0.2rem' }}>
                  {filtered[lightboxIdx].description}
                </p>
              </div>
              <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                {lightboxIdx + 1} / {filtered.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % filtered.length);
            }}
            aria-label="Next"
            style={{
              position: 'fixed',
              right: '1.25rem',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: '#ffffff',
              color: 'var(--text-main)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </main>
  );
}
