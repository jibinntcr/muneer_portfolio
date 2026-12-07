import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { siteData } from '@/data/siteData';

export default function ThoughtLeadershipPage() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <div style={{ maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <span className="pill-tag">Speaking &amp; Workshops</span>
            <h1 className="h1-hero">Thought Leadership</h1>
            <p className="text-lead">{siteData.thoughtLeadership.intro}</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="section-head">
            <span className="pill-tag">Topics</span>
            <h2 className="h2-section">Key Speaking Topics</h2>
            <p className="text-body">
              Actionable sessions tailored for business owners, MSMEs, corporate teams, and students.
            </p>
          </div>

          <div className="grid-2">
            {siteData.thoughtLeadership.topics.map((topic, idx) => (
              <div key={topic.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>
                  0{idx + 1}
                </span>
                <h3 className="h3-card">{topic.title}</h3>
                <p className="text-body" style={{ fontSize: '0.93rem' }}>{topic.desc}</p>
                <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                  <Link
                    href={`/contact?type=Keynote%20Speaking&subject=${encodeURIComponent(`Speaking Request: ${topic.title}`)}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: 'var(--primary)',
                    }}
                  >
                    Request This Topic <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '3rem' }}>
            <div>
              <span className="pill-tag" style={{ marginBottom: '0.85rem' }}>Audiences</span>
              <h2 className="h2-section" style={{ marginBottom: '1rem' }}>Who These Sessions Serve</h2>
              <p className="text-body" style={{ marginBottom: '1.5rem' }}>
                Sessions are tailored to resonate with both grassroots MSME founders and corporate
                leadership teams.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {siteData.thoughtLeadership.audiences.map((aud) => (
                  <div key={aud} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontWeight: 600 }}>
                    <CheckCircle2 size={18} style={{ color: 'var(--primary)' }} />
                    <span>{aud}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="photo-rounded" style={{ aspectRatio: '4 / 3.4' }}>
              <img
                src={siteData.personal.speakingPhoto}
                alt="Muneer KH speaking at MSME Clinic"
                style={{ objectPosition: '58% 22%' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="section-head">
            <span className="pill-tag">Delivery</span>
            <h2 className="h2-section">Engagement Formats</h2>
          </div>

          <div className="grid-3">
            {siteData.thoughtLeadership.formats.map((f) => (
              <div key={f.title} className="card">
                <h3 className="h3-card" style={{ marginBottom: '0.45rem' }}>{f.title}</h3>
                <p className="text-body" style={{ fontSize: '0.92rem' }}>{f.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <Link
              href="/contact?type=Keynote%20Speaking&subject=Keynote%20Speaking%20Invitation"
              className="btn btn-primary"
            >
              Invite Muneer to Speak <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
