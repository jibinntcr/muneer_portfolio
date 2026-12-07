'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Mail, MessageCircle } from 'lucide-react';
import { siteData } from '@/data/siteData';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    setMsg('');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'footer' }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setMsg(data.error || 'Please enter a valid email.');
      } else {
        setStatus('done');
        setMsg(data.message || 'Subscribed!');
        setEmail('');
      }
    } catch {
      setStatus('error');
      setMsg('Unable to subscribe right now.');
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
              <img
                src={siteData.personal.studioPortrait}
                alt="Muneer KH"
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  objectPosition: 'center 15%',
                }}
              />
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.2rem', color: '#ffffff' }}>
                  {siteData.personal.fullName}
                </div>
                <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                  Entrepreneur &amp; Business Builder
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#cbd5e1', maxWidth: '34ch', lineHeight: 1.65 }}>
              {siteData.personal.bioShort}
            </p>
          </div>

          <div>
            <h4 className="footer-title">Pages</h4>
            <ul className="footer-links">
              {siteData.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/admin" style={{ color: '#93c5fd' }}>
                  Inquiries Inbox
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Ventures</h4>
            <ul className="footer-links">
              {siteData.ventures.map((v) => (
                <li key={v.id}>
                  <Link href={`/ventures#${v.id}`}>{v.name}</Link>
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1.25rem', fontSize: '0.88rem', color: '#cbd5e1' }}>
              <a href={siteData.socialLinks.email} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Mail size={14} /> {siteData.socialLinks.emailAddress}
              </a>
              <a href={siteData.socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <MessageCircle size={14} /> {siteData.socialLinks.whatsappDisplay}
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Stay Updated</h4>
            <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginBottom: '0.9rem' }}>
              Get occasional updates on business, AI for MSMEs, and speaking events.
            </p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                style={{
                  padding: '0.78rem 1rem',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: '#ffffff',
                  fontSize: '0.9rem',
                }}
              />
              <button type="submit" className="btn btn-primary" disabled={status === 'loading'} style={{ width: '100%' }}>
                {status === 'done' ? (
                  <>
                    Subscribed <Check size={15} />
                  </>
                ) : (
                  <>
                    {status === 'loading' ? 'Saving...' : 'Subscribe'} <ArrowRight size={15} />
                  </>
                )}
              </button>
              {msg && (
                <span style={{ fontSize: '0.82rem', color: status === 'error' ? '#fca5a5' : '#93c5fd' }}>
                  {msg}
                </span>
              )}
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} {siteData.personal.fullName}. All rights reserved.</span>
          <span>India &bull; UAE</span>
        </div>
      </div>
    </footer>
  );
};
