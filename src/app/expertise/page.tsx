import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowRight, Cpu, Factory, Mic, TrendingUp } from 'lucide-react';
import { siteData } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'Areas of Expertise | Muneer KH',
  description:
    'Manufacturing and operations, finance and business growth, AI for small businesses, and practical speaking and workshops.',
};

const ICONS = [Factory, TrendingUp, Cpu, Mic];

export default function ExpertisePage() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <div style={{ maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <span className="pill-tag">Expertise</span>
            <h1 className="h1-hero">Areas of Expertise</h1>
            <p className="text-lead">
              My experience covers manufacturing operations, financial planning, and the practical
              use of technology in business.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid-2" style={{ gap: '1.75rem' }}>
            {siteData.expertise.map((area, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div
                  key={area.title}
                  className="card"
                  style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', padding: '2rem' }}
                >
                  <div className="icon-box" style={{ marginBottom: '0.25rem' }}>
                    <Icon size={22} />
                  </div>
                  <h2 className="h3-card" style={{ fontSize: '1.4rem' }}>
                    {area.title}
                  </h2>
                  <p className="text-body" style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                    {area.summary}
                  </p>
                  <p className="text-body">{area.detail}</p>
                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: '0.75rem',
                      borderTop: '1px solid var(--border)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                    }}
                  >
                    <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      {area.exampleLabel}
                    </span>
                    {area.linkHref && area.linkText && (
                      <Link
                        href={area.linkHref}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontSize: '0.88rem',
                          fontWeight: 700,
                          color: 'var(--primary)',
                        }}
                      >
                        {area.linkText} <ArrowRight size={14} />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
