import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteData } from '@/data/siteData';

export default function AboutPage() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <div style={{ maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <span className="pill-tag">About Muneer KH</span>
            <h1 className="h1-hero">A Builder at Heart</h1>
            <p className="text-lead">{siteData.personal.aboutManifesto}</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: '3.5rem' }}>
            <div>
              <h2 className="h2-section" style={{ marginBottom: '1.5rem' }}>
                Journey &amp; Experience
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {siteData.timeline.map((item) => (
                  <div key={item.period} className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span className="pill-tag" style={{ fontSize: '0.76rem' }}>{item.period}</span>
                      <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                        {item.role}
                      </span>
                    </div>
                    <h3 className="h3-card" style={{ marginBottom: '0.45rem' }}>{item.title}</h3>
                    <p className="text-body" style={{ fontSize: '0.94rem' }}>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="photo-rounded" style={{ aspectRatio: '4 / 3.6' }}>
                <img
                  src={siteData.personal.teamPhoto}
                  alt="Muneer KH with team at CIASL Office"
                  style={{ objectPosition: 'center 25%' }}
                />
              </div>
              <div className="card" style={{ background: 'var(--bg-soft)' }}>
                <h3 className="h3-card" style={{ marginBottom: '0.85rem' }}>Guiding Principles</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {siteData.coreRealisations.map((quote) => (
                    <p key={quote} className="text-body" style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                      &ldquo;{quote}&rdquo;
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <div className="section-head">
            <span className="pill-tag">Philosophy</span>
            <h2 className="h2-section">The Entrepreneur&rsquo;s Responsibility</h2>
            <p className="text-body">
              Entrepreneurship is a commitment to building durable organisations that serve
              customers, empower teams, and strengthen communities.
            </p>
          </div>

          <div className="grid-3">
            {siteData.entrepreneurRoles.map((r) => (
              <div key={r.title} className="card">
                <h3 className="h3-card" style={{ marginBottom: '0.5rem' }}>{r.title}</h3>
                <p className="text-body" style={{ fontSize: '0.93rem' }}>{r.description}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/ventures" className="btn btn-primary">
              Explore Ventures <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
