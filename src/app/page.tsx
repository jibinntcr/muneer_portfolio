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
  Users,
} from 'lucide-react';
import { siteData } from '@/data/siteData';

const PILLAR_ICONS = [Briefcase, Factory, Cpu, Users];

export default function HomePage() {
  return (
    <main>
      {/* 1. CLEAN FLIXTA SPLIT HERO */}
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

            <h1 className="h1-hero">
              Building Businesses.
              <br />
              <span style={{ color: 'var(--primary)' }}>Empowering Industries.</span>
            </h1>

            <p className="text-lead" style={{ maxWidth: '52ch' }}>
              {siteData.personal.heroIntro}
            </p>

            <div className="btn-group">
              <Link href="/ventures" className="btn btn-primary">
                Explore Ventures <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Contact Me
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
                  background: '#ecfdf5',
                  color: '#059669',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Briefcase size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>Managing Director</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  NEOM Panels &bull; CFO, Infinio
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SIMPLE ECOSYSTEM STRIP */}
      <section className="trust-strip">
        <div className="container trust-strip-row">
          {siteData.trustBadges.map((item) => (
            <span key={item} className="trust-item">
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 3. ABOUT ME SECTION */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 'clamp(2rem, 5vw, 4.25rem)' }}>
            <div className="photo-rounded" style={{ aspectRatio: '4 / 4.2' }}>
              <img
                src={siteData.personal.aboutPhoto}
                alt="Muneer KH speaking at Super SBI 2.0"
                style={{ objectPosition: 'center 20%' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <span className="pill-tag" style={{ alignSelf: 'flex-start' }}>
                About Me
              </span>
              <h2 className="h2-section">
                Connecting Industrial Strength with Modern Technology
              </h2>
              <p className="text-body">
                Muneer KH is a hands-on entrepreneur and executive leader focused on building
                resilient, high-trust organisations across traditional industry and emerging
                technology.
              </p>
              <p className="text-body">
                As Managing Director of NEOM Panels, CFO of Infinio Technology Solutions, and
                Director at DAOZ AI Labs, he bridges manufacturing discipline, financial clarity,
                and applied AI—while empowering MSMEs, corporate teams, and youth athletics across
                India and the UAE.
              </p>

              <div className="stats-row" style={{ marginTop: '0.4rem' }}>
                {siteData.stats.map((st) => (
                  <div key={st.label} className="stat-box">
                    <div className="stat-val">{st.value}</div>
                    <div className="stat-lbl">{st.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '0.6rem' }}>
                <Link href="/about" className="btn btn-primary">
                  Read Full Story <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AREAS OF EXPERTISE (4 CLEAN CARDS) */}
      <section className="section bg-soft">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="pill-tag">What I Do</span>
              <h2 className="h2-section">Areas of Expertise</h2>
              <p className="text-body">
                Hands-on experience across business building, manufacturing operations, enterprise
                technology, and ecosystem leadership.
              </p>
            </div>
            <Link href="/expertise" className="btn btn-outline">
              All 17 Capabilities <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-4">
            {siteData.expertise.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div key={pillar.category} className="card">
                  <div className="icon-box">
                    <Icon size={22} />
                  </div>
                  <h3 className="h3-card" style={{ marginBottom: '0.55rem' }}>
                    {pillar.category}
                  </h3>
                  <p className="text-body" style={{ fontSize: '0.92rem' }}>
                    {pillar.shortDesc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. VENTURES PORTFOLIO (2x2 CLEAN PHOTO CARDS) */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="pill-tag">Portfolio</span>
              <h2 className="h2-section">Ventures &amp; Leadership</h2>
              <p className="text-body">
                Building resilient companies across manufacturing, software, applied AI, and youth
                sports.
              </p>
            </div>
            <Link href="/ventures" className="btn btn-outline">
              View All Ventures <ArrowRight size={15} />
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
                      Explore Details <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SPEAKING & WORKSHOPS (WITH REAL MSME PHOTO) */}
      <section className="section bg-soft">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 'clamp(2rem, 5vw, 4rem)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <span className="pill-tag" style={{ alignSelf: 'flex-start' }}>
                <Mic size={14} /> Speaking &amp; Workshops
              </span>
              <h2 className="h2-section">Sharing Practical Knowledge with Founders &amp; Teams</h2>
              <p className="text-body">{siteData.thoughtLeadership.intro}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.35rem' }}>
                {siteData.thoughtLeadership.topics.slice(0, 4).map((t) => (
                  <div
                    key={t.title}
                    style={{
                      background: '#ffffff',
                      border: '1px solid var(--border)',
                      borderRadius: '12px',
                      padding: '1rem 1.2rem',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.98rem', marginBottom: '0.2rem' }}>
                      {t.title}
                    </div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-body)' }}>{t.desc}</div>
                  </div>
                ))}
              </div>

              <div className="btn-group" style={{ marginTop: '0.5rem' }}>
                <Link href="/thought-leadership" className="btn btn-primary">
                  View All Topics <ArrowRight size={15} />
                </Link>
                <Link href="/contact?type=Keynote%20Speaking" className="btn btn-outline">
                  Invite to Speak
                </Link>
              </div>
            </div>

            <div className="photo-rounded" style={{ aspectRatio: '4 / 3.4' }}>
              <img
                src={siteData.personal.speakingPhoto}
                alt="Muneer KH speaking at MSME Clinic on Artificial Intelligence for MSMEs"
                style={{ objectPosition: '58% 22%' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. REAL MOMENTS GALLERY PREVIEW */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="pill-tag">Moments &amp; Events</span>
              <h2 className="h2-section">In Action Across India &amp; UAE</h2>
              <p className="text-body">
                Highlights from MSME AI clinics, SBI workshops, KSUM, BNI, and GITEX GLOBAL Dubai.
              </p>
            </div>
            <Link href="/media" className="btn btn-outline">
              Full Photo Gallery <ArrowRight size={15} />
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

      {/* 8. SIMPLE CONTACT CTA BANNER */}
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
          <span className="pill-tag pill-tag-dark">Let&rsquo;s Connect</span>
          <h2 className="h2-section" style={{ color: '#ffffff' }}>
            Have a Partnership, Speaking Event, or Project in Mind?
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '1.04rem', lineHeight: 1.7 }}>
            Reach out directly for business collaborations, MSME &amp; AI workshops, keynote
            sessions, or strategic advisory.
          </p>
          <div className="btn-group" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
            <Link href="/contact" className="btn btn-white">
              Start a Conversation <ArrowRight size={16} />
            </Link>
            <a
              href={siteData.socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-white"
            >
              <MessageCircle size={16} /> WhatsApp Direct
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
