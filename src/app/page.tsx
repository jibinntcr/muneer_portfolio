import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  Cpu,
  Factory,
  Linkedin,
  Mail,
  MessageCircle,
  Mic,
  TrendingUp,
} from 'lucide-react';
import { siteData } from '@/data/siteData';

const EXPERTISE_ICONS = [Factory, TrendingUp, Cpu, Mic];

export default function HomePage() {
  return (
    <main>
      {/* 1. HERO */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-left">
            <div className="hero-artistic-greeting">
              <span className="hero-greeting-prefix">Hello, I&rsquo;m</span>
              <span className="hero-greeting-signature">
                {siteData.personal.fullName}
                <svg
                  className="hero-signature-underline"
                  viewBox="0 0 220 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5C58 3.2 142 2.2 217 8.5"
                    stroke="#1B3A6B"
                    strokeOpacity="0.45"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </div>

            <h1 className="h1-hero">{siteData.personal.heroHeading}</h1>

            <p className="text-lead" style={{ maxWidth: '54ch' }}>
              {siteData.personal.heroDescription}
            </p>

            <div className="btn-group">
              <Link href="/ventures" className="btn btn-primary">
                Explore My Ventures <ArrowRight size={16} />
              </Link>
              <Link href="/contact?type=Keynote%20Speaking" className="btn btn-outline">
                Invite Me to Speak
              </Link>
            </div>

            <div className="hero-socials">
              <a
                href={siteData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={siteData.socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle"
                aria-label="WhatsApp"
              >
                <MessageCircle size={17} />
              </a>
              <a
                href={siteData.socialLinks.email}
                className="social-circle"
                aria-label="Email"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-photo-card">
              <img src={siteData.personal.heroPortrait} alt="Muneer KH" />
            </div>

            <div className="hero-float-chip chip-bottom-left">
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'var(--primary-soft)',
                  color: 'var(--primary)',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <Briefcase size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, lineHeight: 1.3 }}>
                  Managing Director, NEOM Panels
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.35, marginTop: '2px' }}>
                  Chief Financial Officer, Infinio Technology Solutions
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ECOSYSTEM STRIP */}
      <section className="trust-strip">
        <div className="container trust-strip-row">
          {siteData.trustBadges.map((item) => (
            <span key={item} className="trust-item">
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 3. ABOUT PREVIEW */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 'clamp(2rem, 5vw, 4.25rem)' }}>
            <div className="photo-rounded" style={{ aspectRatio: '4 / 4.2' }}>
              <img
                src={siteData.personal.aboutPhoto}
                alt="Muneer KH presenting at the Super SBI 2.0 Engagement Programme"
                style={{ objectPosition: 'center 20%' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <span className="pill-tag" style={{ alignSelf: 'flex-start' }}>
                About
              </span>
              <h2 className="h2-section">About Muneer</h2>
              <p className="text-body">
                My work spans the factory floor, financial planning, and workshops with business
                owners. At NEOM Panels, I work across manufacturing, product quality, and dealer
                relationships. At Infinio, I bring a finance perspective to the decisions that come
                with growing a technology company. I also founded Flexon Sports Foundation to create
                more opportunities for young people to participate in sport.
              </p>

              <div style={{ marginTop: '0.5rem' }}>
                <Link href="/about" className="btn btn-primary">
                  More About Me <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. VENTURES & LEADERSHIP (PRIORITY DIRECTLY AFTER ABOUT) */}
      <section className="section bg-soft">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="pill-tag">Portfolio</span>
              <h2 className="h2-section">Ventures &amp; Leadership</h2>
              <p className="text-body">
                Four roles across manufacturing, technology, applied AI, and youth sports.
              </p>
            </div>
            <Link href="/ventures" className="btn btn-outline">
              Explore My Ventures <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-2">
            {siteData.ventures.map((v) => (
              <div key={v.id} className="venture-card">
                <div className="venture-card-img">
                  <img
                    src={v.image}
                    alt={v.imageAlt}
                    style={{ objectPosition: v.objectPosition }}
                  />
                </div>
                <div className="venture-card-body">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                    <span className="pill-tag" style={{ fontSize: '0.76rem', padding: '0.3rem 0.75rem' }}>
                      {v.role}
                    </span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {v.shortSector}
                    </span>
                  </div>
                  <h3 className="h3-card" style={{ fontSize: '1.4rem' }}>
                    {v.name}
                  </h3>
                  <p className="text-body" style={{ fontSize: '0.94rem' }}>
                    {v.description}
                  </p>
                  <div style={{ marginTop: 'auto', paddingTop: '0.6rem' }}>
                    <Link
                      href={`/ventures#${v.id}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        color: 'var(--primary)',
                      }}
                    >
                      {v.ctaLabel} <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AREAS OF EXPERTISE */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="pill-tag">Expertise</span>
              <h2 className="h2-section">Areas of Expertise</h2>
              <p className="text-body">
                My experience covers manufacturing operations, financial planning, and the practical
                use of technology in business.
              </p>
            </div>
            <Link href="/expertise" className="btn btn-outline">
              Explore My Expertise <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-4">
            {siteData.expertise.map((area, idx) => {
              const Icon = EXPERTISE_ICONS[idx % EXPERTISE_ICONS.length];
              return (
                <div key={area.title} className="card">
                  <div className="icon-box">
                    <Icon size={22} />
                  </div>
                  <h3 className="h3-card" style={{ marginBottom: '0.55rem' }}>
                    {area.title}
                  </h3>
                  <p className="text-body" style={{ fontSize: '0.92rem' }}>
                    {area.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. SPEAKING & WORKSHOPS */}
      <section className="section bg-soft">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 'clamp(2rem, 5vw, 4rem)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <span className="pill-tag" style={{ alignSelf: 'flex-start' }}>
                <Mic size={14} /> Speaking &amp; Workshops
              </span>
              <h2 className="h2-section">Speaking &amp; Workshops</h2>
              <p className="text-body">{siteData.speaking.homeBody}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.35rem' }}>
                <div
                  style={{
                    background: '#ffffff',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    padding: '1.1rem 1.25rem',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.98rem', marginBottom: '0.25rem' }}>
                    MSME Clinic under the RAMP initiative
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-body)' }}>
                    A session on practical applications of AI for small businesses.
                  </div>
                </div>

                <div
                  style={{
                    background: '#ffffff',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    padding: '1.1rem 1.25rem',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.98rem', marginBottom: '0.25rem' }}>
                    Super SBI 2.0 Engagement Programme
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-body)' }}>
                    A session on digital presence, customer journeys, and business growth.
                  </div>
                </div>
              </div>

              <div className="btn-group" style={{ marginTop: '0.5rem' }}>
                <Link href="/thought-leadership" className="btn btn-primary">
                  View Speaking Topics <ArrowRight size={15} />
                </Link>
                <Link href="/contact?type=Keynote%20Speaking" className="btn btn-outline">
                  Invite Me to Speak
                </Link>
              </div>
            </div>

            <div className="photo-rounded" style={{ aspectRatio: '4 / 3.4' }}>
              <img
                src={siteData.personal.speakingPhoto}
                alt="Muneer KH speaking at the MSME Clinic under the RAMP initiative"
                style={{ objectPosition: '58% 22%' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. EVENTS & ENGAGEMENTS GALLERY PREVIEW */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="pill-tag">Gallery</span>
              <h2 className="h2-section">Events &amp; Engagements</h2>
              <p className="text-body">
                Highlights from workshops, business events, and industry engagements in India and
                the UAE.
              </p>
            </div>
            <Link href="/media" className="btn btn-outline">
              View Gallery <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-3">
            {siteData.media.slice(0, 6).map((item) => (
              <Link key={item.id} href="/media" className="gallery-card">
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
                  <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{item.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CONTACT SECTION */}
      <section className="section bg-navy">
        <div
          className="container"
          style={{
            textAlign: 'center',
            maxWidth: '720px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.25rem',
          }}
        >
          <span className="pill-tag pill-tag-dark">Contact</span>
          <h2 className="h2-section" style={{ color: '#ffffff' }}>
            Discuss a Partnership or Book a Session
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '1.04rem', lineHeight: 1.7 }}>
            If you&rsquo;re planning a workshop, organising an event, or exploring a business
            partnership, tell me a little about what you have in mind.
          </p>
          <div className="btn-group" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
            <Link href="/contact" className="btn btn-white">
              Get in Touch <ArrowRight size={16} />
            </Link>
            <a
              href={siteData.socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-white"
            >
              <MessageCircle size={16} /> Message on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
