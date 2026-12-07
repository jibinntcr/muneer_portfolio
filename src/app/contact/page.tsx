'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { siteData } from '@/data/siteData';

function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<{ referenceId: string; subject: string } | null>(null);

  useEffect(() => {
    const subj = searchParams.get('subject');
    const type = searchParams.get('type');
    if (subj) {
      setForm((prev) => ({ ...prev, subject: subj }));
    } else if (type && type.toLowerCase().includes('speak')) {
      setForm((prev) => ({ ...prev, subject: prev.subject || 'Speaking & Workshop Invitation' }));
    }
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
        setError(data.error || 'Could not save enquiry.');
      } else {
        setReceipt({
          referenceId: data.inquiry.referenceId,
          subject: data.inquiry.subject,
        });
        setForm({
          name: '',
          email: '',
          phone: '',
          organization: '',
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
          <span>Enquiry Received &bull; Reference {receipt.referenceId}</span>
        </div>
        <h3 className="h3-card" style={{ marginBottom: '0.5rem' }}>
          Thank you for getting in touch
        </h3>
        <p className="text-body" style={{ marginBottom: '1.5rem' }}>
          Your message regarding <strong>{receipt.subject}</strong> has been saved. I will review
          the details and respond soon.
        </p>
        <div className="btn-group">
          <button type="button" className="btn btn-primary" onClick={() => setReceipt(null)}>
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: '2rem' }} noValidate>
      <div className="form-grid">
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

        <div>
          <label htmlFor="phone" className="field-label">Phone / WhatsApp</label>
          <input
            id="phone"
            type="tel"
            className="field-input"
            placeholder="Optional"
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
          />
        </div>

        <div>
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
            placeholder="What would you like to discuss?"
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
            placeholder="Share details about your partnership idea or event (date, audience, and topic)..."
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
            {submitting ? 'Sending...' : 'Send Enquiry'} <Send size={15} />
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
          <div style={{ maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <span className="pill-tag">Contact</span>
            <h1 className="h1-hero">Discuss a Partnership or Book a Session</h1>
            <p className="text-lead">
              If you&rsquo;re planning a workshop, organising an event, or exploring a business
              partnership, send me a message with a few details. For speaking invitations, please
              include the event date, audience, and topic.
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
