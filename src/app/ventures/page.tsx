import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { siteData } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'Ventures & Leadership | Muneer KH',
  description:
    'NEOM Panels, Infinio Technology Solutions, DAOZ AI Labs, and Flexon Sports Foundation — Muneer KH’s roles across manufacturing, technology services, applied AI, and youth sports.',
};

export default function VenturesPage() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <div style={{ maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <span className="pill-tag">Portfolio</span>
            <h1 className="h1-hero">Ventures &amp; Leadership</h1>
            <p className="text-lead">
              The companies and initiatives I work with span engineered wood manufacturing,
              technology services, applied AI, and youth sports.
            </p>
          </div>
        </div>
      </section>

      {siteData.ventures.map((v, idx) => (
        <section
          key={v.id}
          id={v.id}
          className={`section ${idx % 2 === 0 ? 'bg-white' : 'bg-soft'}`}
        >
          <div className="container">
            <div className="grid-2" style={{ alignItems: 'center', gap: '3rem' }}>
              <div className="photo-rounded" style={{ aspectRatio: '16 / 11' }}>
                <img
                  src={v.image}
                  alt={v.imageAlt}
                  style={{ objectPosition: v.objectPosition }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
                  <span className="pill-tag">{v.role}</span>
                  <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    {v.sector}
                  </span>
                </div>

                <h2 className="h2-section">{v.name}</h2>

                <p className="text-lead">{v.description}</p>

                <div
                  className="card"
                  style={{
                    padding: '1.35rem 1.5rem',
                    background: idx % 2 === 0 ? 'var(--bg-soft)' : '#ffffff',
                  }}
                >
                  <h3 style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.75rem' }}>
                    Areas of Focus
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {v.areasOfFocus.map((item) => (
                      <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <CheckCircle2 size={17} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                        <span className="text-body" style={{ fontSize: '0.95rem', fontWeight: 500 }}>
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: '0.35rem' }}>
                  <Link
                    href={`/contact?type=Business%20Partnership&subject=${encodeURIComponent(`Enquiry regarding ${v.name}`)}`}
                    className="btn btn-primary"
                  >
                    Enquire About {v.name} <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
