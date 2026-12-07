import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteData } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'About Muneer KH | Manufacturing, Technology & Speaking',
  description:
    'Learn about Muneer KH’s work across engineered wood manufacturing at NEOM Panels, finance at Infinio Technology Solutions, applied AI at DAOZ AI Labs, and Flexon Sports Foundation.',
};

export default function AboutPage() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <div style={{ maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <span className="pill-tag">About</span>
            <h1 className="h1-hero">About Muneer KH</h1>
            <p className="text-lead">
              My background is in business operations, financial planning, and B2B market
              development. Working with suppliers, teams, and customers shaped how I approach
              growth today.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: '3.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card">
                <h2 className="h3-card" style={{ marginBottom: '0.6rem', color: 'var(--primary)' }}>
                  Manufacturing and commercial operations
                </h2>
                <p className="text-body">
                  As Managing Director of NEOM Panels, I work across engineered wood panel
                  manufacturing, product quality, and dealer relationships.
                </p>
              </div>

              <div className="card">
                <h2 className="h3-card" style={{ marginBottom: '0.6rem', color: 'var(--primary)' }}>
                  Finance and technology
                </h2>
                <p className="text-body">
                  As Chief Financial Officer of Infinio Technology Solutions, I oversee finance and
                  support decisions about how the company grows. Infinio works with organisations on
                  software development, training programmes, and marketing and creative services.
                </p>
              </div>

              <div className="card">
                <h2 className="h3-card" style={{ marginBottom: '0.6rem', color: 'var(--primary)' }}>
                  Speaking and community work
                </h2>
                <p className="text-body">
                  My work at DAOZ AI Labs focuses on practical ways businesses can use AI and
                  analytics. I also share that experience through workshops, including the MSME
                  Clinic under the RAMP initiative and the Super SBI 2.0 Engagement Programme.
                  Through Flexon Sports Foundation, I support opportunities for young people to take
                  part in sport.
                </p>
              </div>

              <div className="btn-group" style={{ marginTop: '0.5rem' }}>
                <Link href="/ventures" className="btn btn-primary">
                  Explore My Ventures <ArrowRight size={16} />
                </Link>
                <Link href="/contact?type=Keynote%20Speaking" className="btn btn-outline">
                  Invite Me to Speak
                </Link>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="photo-rounded" style={{ aspectRatio: '4 / 3.2' }}>
                <img
                  src={siteData.personal.teamPhoto}
                  alt="Muneer KH with the Infinio Technology Solutions team at the CIASL office"
                  style={{ objectPosition: 'center 25%' }}
                />
              </div>
              <div className="photo-rounded" style={{ aspectRatio: '4 / 3' }}>
                <img
                  src={siteData.personal.speakingPhoto}
                  alt="Muneer KH speaking at the MSME Clinic under the RAMP initiative"
                  style={{ objectPosition: '58% 22%' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
