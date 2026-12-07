import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { siteData } from '@/data/siteData';

export default function VenturesPage() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <div style={{ maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <span className="pill-tag">Ventures Portfolio</span>
            <h1 className="h1-hero">Companies &amp; Initiatives</h1>
            <p className="text-lead">
              A focused portfolio spanning engineered wood manufacturing, enterprise software,
              artificial intelligence, and youth sports development.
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
            <div className="grid-2" style={{ alignItems: 'start', gap: '3rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div className="photo-rounded" style={{ aspectRatio: '16 / 11' }}>
                  <img
                    src={v.image}
                    alt={v.imageAlt}
                    style={{ objectPosition: v.objectPosition }}
                  />
                </div>
                <div className="card" style={{ padding: '1.25rem 1.5rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.88rem' }}>
                    <div>
                      <div style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Role</div>
                      <div style={{ fontWeight: 700, marginTop: '0.2rem' }}>{v.role}</div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Sector</div>
                      <div style={{ fontWeight: 700, marginTop: '0.2rem' }}>{v.shortSector}</div>
                    </div>
                    <div style={{ gridColumn: 'span 2' }}>
                      <div style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Legal Entity</div>
                      <div style={{ fontWeight: 700, marginTop: '0.2rem' }}>{v.legalName}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <span className="pill-tag" style={{ alignSelf: 'flex-start' }}>
                  {v.sector}
                </span>
                <h2 className="h2-section">{v.name}</h2>
                <p className="text-lead">{v.description}</p>

                <div className="grid-2" style={{ gap: '1rem' }}>
                  <div className="card" style={{ padding: '1.35rem' }}>
                    <h3 style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.45rem' }}>
                      Vision
                    </h3>
                    <p className="text-body" style={{ fontSize: '0.9rem' }}>{v.vision}</p>
                  </div>
                  <div className="card" style={{ padding: '1.35rem' }}>
                    <h3 style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.45rem' }}>
                      Mission
                    </h3>
                    <p className="text-body" style={{ fontSize: '0.9rem' }}>{v.mission}</p>
                  </div>
                </div>

                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                    Key Focus Areas
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {v.focusPoints.map((pt) => (
                      <div key={pt} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                        <CheckCircle2 size={17} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '4px' }} />
                        <span className="text-body" style={{ fontSize: '0.94rem' }}>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: '0.5rem' }}>
                  <Link
                    href={`/contact?subject=${encodeURIComponent(`Inquiry regarding ${v.name}`)}`}
                    className="btn btn-primary"
                  >
                    Inquire About {v.name} <ArrowRight size={15} />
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
