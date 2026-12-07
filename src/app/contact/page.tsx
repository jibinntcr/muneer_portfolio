'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Database, Mail, MessageCircle, Send } from 'lucide-react';
import { siteData } from '@/data/siteData';
import type { InquiryType } from '@/models/Inquiry';

const INQUIRY_TYPES: InquiryType[] = [
  'Business Partnership',
  'Keynote Speaking',
  'AI & Tech Advisory',
  'Mentorship & General',
];

function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    inquiryType: 'Business Partnership' as InquiryType,
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<{ referenceId: string; storage: string; subject: string } | null>(
    null
  );

  useEffect(() => {
    const subj = searchParams.get('subject');
    const type = searchParams.get('type') as InquiryType | null;
    setForm((prev) => ({
      ...prev,
      subject: subj || prev.subject,
      inquiryType: type && INQUIRY_TYPES.includes(type) ? type : prev.inquiryType,
    }));
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError('Please complete all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not save inquiry.');
      } else {
        setReceipt({
          referenceId: data.inquiry.referenceId,
          storage: data.storage,
          subject: data.inquiry.subject,
        });
        setForm({
          name: '',
          email: '',
          organization: '',
          inquiryType: 'Business Partnership',
          subject: '',
          message: '',
        });
      }
    } catch {
      setError('Network error while saving. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className="card" style={{ padding: '2.25rem', borderColor: '#bbf7d0', background: '#f0fdf4' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#15803d', fontWeight: 700, marginBottom: '0.75rem' }}>
          <CheckCircle2 size={22} />
          <span>Inquiry Saved &bull; Reference {receipt.referenceId}</span>
        </div>
        <h3 className="h3-card" style={{ marginBottom: '0.5rem' }}>
          Thank you for reaching out!
        </h3>
        <p className="text-body" style={{ marginBottom: '1.5rem' }}>
          Your message regarding <strong>{receipt.subject}</strong> has been saved to the backend (
          {receipt.storage === 'mongodb' ? 'MongoDB' : 'Local Datastore'}).
        </p>
        <div className="btn-group">
          <button type="button" className="btn btn-primary" onClick={() => setReceipt(null)}>
            Send Another Message
          </button>
          <Link href="/admin" className="btn btn-outline">
            <Database size={15} /> View in Inbox
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: '2rem' }} noValidate>
      <div className="form-grid">
        <div className="form-span-2">
          <label className="field-label">Inquiry Type</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {INQUIRY_TYPES.map((t) => {
              const active = form.inquiryType === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, inquiryType: t }))}
                  style={{
                    padding: '0.5rem 0.95rem',
                    borderRadius: '999px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    border: `1px solid ${active ? 'var(--primary)' : 'var(--border-strong)'}`,
                    background: active ? 'var(--primary)' : '#ffffff',
                    color: active ? '#ffffff' : 'var(--text-body)',
                  }}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="name" className="field-label">Full Name *</label>
          <input
            id="name"
            type="text"
            className="field-input"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="field-label">Email Address *</label>
          <input
            id="email"
            type="email"
            className="field-input"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            required
          />
        </div>

        <div className="form-span-2">
          <label htmlFor="org" className="field-label">Organisation / Company</label>
          <input
            id="org"
            type="text"
            className="field-input"
            placeholder="Optional"
            value={form.organization}
            onChange={(e) => setForm((p) => ({ ...p, organization: e.target.value }))}
          />
        </div>

        <div className="form-span-2">
          <label htmlFor="subject" className="field-label">Subject *</label>
          <input
            id="subject"
            type="text"
            className="field-input"
            placeholder="How can we collaborate?"
            value={form.subject}
            onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
            required
          />
        </div>

        <div className="form-span-2">
          <label htmlFor="message" className="field-label">Message *</label>
          <textarea
            id="message"
            className="field-input"
            placeholder="Share details about your inquiry..."
            value={form.message}
            onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            required
          />
        </div>

        {error && (
          <div className="form-span-2" style={{ color: '#dc2626', fontSize: '0.88rem', fontWeight: 600 }}>
            {error}
          </div>
        )}

        <div className="form-span-2">
          <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
            {submitting ? 'Saving...' : 'Send Message'} <Send size={15} />
          </button>
        </div>
      </div>
    </form>
  );
}

export default function ContactPage() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <div style={{ maxWidth: '720px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <span className="pill-tag">Contact</span>
            <h1 className="h1-hero">Let&rsquo;s Start a Conversation</h1>
            <p className="text-lead">
              For business partnerships, speaking invitations, AI workshops, or mentorship, send a
              message below or connect directly.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: '2.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h2 className="h2-section" style={{ fontSize: '1.65rem', marginBottom: '0.25rem' }}>
                Direct Channels
              </h2>

              <a href={siteData.socialLinks.email} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>Email</div>
                  <div style={{ fontWeight: 600 }}>{siteData.socialLinks.emailAddress}</div>
                </div>
                <Mail size={19} style={{ color: 'var(--primary)' }} />
              </a>

              <a href={siteData.socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>WhatsApp</div>
                  <div style={{ fontWeight: 600 }}>{siteData.socialLinks.whatsappDisplay}</div>
                </div>
                <MessageCircle size={19} style={{ color: 'var(--primary)' }} />
              </a>

              <a href={siteData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>LinkedIn</div>
                  <div style={{ fontWeight: 600 }}>linkedin.com/in/muneer-kh</div>
                </div>
                <ArrowUpRight size={19} style={{ color: 'var(--primary)' }} />
              </a>

              <a href={siteData.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>Facebook</div>
                  <div style={{ fontWeight: 600 }}>facebook.com/muneer.kh.975562</div>
                </div>
                <ArrowUpRight size={19} style={{ color: 'var(--primary)' }} />
              </a>
            </div>

            <Suspense fallback={<div className="card">Loading form...</div>}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
