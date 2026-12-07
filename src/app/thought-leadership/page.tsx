import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteData } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'Speaking & Workshops | Muneer KH',
  description:
    'Talks and workshops for business owners, founders, and corporate teams on practical AI for MSMEs, digital presence and customer journeys, and growing a manufacturing business.',
};

export default function SpeakingPage() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <div style={{ maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <span className="pill-tag">Speaking</span>
            <h1 className="h1-hero">Speaking &amp; Workshops</h1>
            <p className="text-lead">{siteData.speaking.pageIntro}</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="section-head">
            <span className="pill-tag">Topics</span>
            <h2 className="h2-section">Speaking Topics</h2>
          </div>

          <div className="grid-3">
            {siteData.speaking.topics.map((topic) => (
              <div
                key={topic.title}
                className="card"
                style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
              >
                <h3 className="h3-card" style={{ fontSize: '1.32rem' }}>
                  {topic.title}
                </h3>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--primary)' }}>
                  {topic.audience}
                </p>
                <p className="text-body" style={{ fontSize: '0.94rem' }}>
                  {topic.description}
                </p>
                <div style={{ marginTop: 'auto', paddingTop: '0.6rem' }}>
                  <Link
                    href={`/contact?type=Keynote%20Speaking&subject=${encodeURIComponent(`Speaking Enquiry: ${topic.title}`)}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: 'var(--primary)',
                    }}
                  >
                    Enquire About This Topic <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <div className="section-head">
            <span className="pill-tag">Recent Sessions</span>
            <h2 className="h2-section">Past Engagements</h2>
          </div>

          <div className="grid-2">
            {siteData.speaking.pastEngagements.map((eng) => (
              <div key={eng.id} className="venture-card">
                <div className="venture-card-img">
                  <img
                    src={eng.image}
                    alt={eng.imageAlt}
                    style={{ objectPosition: eng.objectPosition }}
                  />
                </div>
                <div className="venture-card-body">
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary)' }}>
                    {eng.organiser}
                  </div>
                  <h3 className="h3-card" style={{ fontSize: '1.35rem' }}>
                    {eng.title}
                  </h3>
                  <p className="text-body" style={{ fontSize: '0.94rem' }}>
                    {eng.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/contact?type=Keynote%20Speaking" className="btn btn-primary">
              Invite Me to Speak <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
