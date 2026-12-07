'use client';

import React, { useState } from 'react';
import { siteData } from '@/data/siteData';
import { GalleryGrid } from '@/components/GalleryGrid';

export default function MediaPage() {
  const [selected, setSelected] = useState<string>('All');

  const categories = ['All', 'Speaking', 'Business', 'Dubai & GITEX', 'Community'];
  const filtered =
    selected === 'All'
      ? siteData.media
      : siteData.media.filter((item) => item.category === selected);

  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <div style={{ maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <span className="pill-tag">Gallery</span>
            <h1 className="h1-hero">Events &amp; Engagements</h1>
            <p className="text-lead">
              Photos from speaking engagements, business events, and industry meetings in India and
              the UAE.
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
                  onClick={() => setSelected(cat)}
                  className={active ? 'btn btn-primary' : 'btn btn-outline'}
                  style={{ minHeight: '44px', padding: '0.58rem 1.2rem', fontSize: '0.86rem' }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <GalleryGrid items={filtered} showDescription />
        </div>
      </section>
    </main>
  );
}
