import React from 'react';
import { siteData } from '@/data/siteData';

export default function ExpertisePage() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <div style={{ maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <span className="pill-tag">Capabilities</span>
            <h1 className="h1-hero">Areas of Expertise</h1>
            <p className="text-lead">
              Practical experience across four core pillars: business building, industrial
              operations, technology &amp; AI, and community ecosystems.
            </p>
          </div>
        </div>
      </section>

      {siteData.expertise.map((group, idx) => (
        <section key={group.category} className={`section ${idx % 2 === 0 ? 'bg-white' : 'bg-soft'}`}>
          <div className="container">
            <div className="section-head">
              <span className="pill-tag">Pillar 0{idx + 1}</span>
              <h2 className="h2-section">{group.category}</h2>
              <p className="text-body">{group.shortDesc}</p>
            </div>

            <div className="grid-3">
              {group.items.map((item) => (
                <div key={item.title} className="card">
                  <h3 className="h3-card" style={{ marginBottom: '0.5rem' }}>
                    {item.title}
                  </h3>
                  <p className="text-body" style={{ fontSize: '0.93rem' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
