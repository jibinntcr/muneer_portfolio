'use client';

import React, { useState } from 'react';
import { Database, Lock, RefreshCw, Trash2 } from 'lucide-react';
import type { IInquiry, InquiryStatus } from '@/models/Inquiry';

export default function AdminInboxPage() {
  const [passcode, setPasscode] = useState('muneer2026');
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [storage, setStorage] = useState('');
  const [inquiries, setInquiries] = useState<IInquiry[]>([]);

  const fetchInquiries = async (code: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/inquiries', {
        headers: { 'x-admin-passcode': code },
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid passcode');
        setUnlocked(false);
      } else {
        setInquiries(data.inquiries || []);
        setStorage(data.storage || '');
        setUnlocked(true);
      }
    } catch {
      setError('Failed to reach backend API.');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: InquiryStatus) => {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-passcode': passcode,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setInquiries((prev) => prev.map((item) => (item._id === id ? { ...item, status } : item)));
    }
  };

  const removeItem = async (id: string) => {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-passcode': passcode },
    });
    if (res.ok) {
      setInquiries((prev) => prev.filter((item) => item._id !== id));
    }
  };

  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <div style={{ maxWidth: '720px', display: 'flex', flexDirection: 'column', gap: '0.85rem', alignItems: 'flex-start' }}>
            <span className="pill-tag">Backend Inbox</span>
            <h1 className="h1-hero">Saved Inquiries</h1>
            <p className="text-lead">
              View and manage all inquiries submitted through the Contact page (saved to MongoDB
              when <code>MONGODB_URI</code> is set in <code>.env.local</code>).
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          {!unlocked ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                fetchInquiries(passcode);
              }}
              className="card"
              style={{ maxWidth: '440px', display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Lock size={18} style={{ color: 'var(--primary)' }} />
                <h2 className="h3-card">Unlock Inbox</h2>
              </div>
              <p className="text-body" style={{ fontSize: '0.88rem' }}>
                Default passcode: <code>muneer2026</code>
              </p>
              <input
                type="password"
                className="field-input"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Passcode"
              />
              {error && <span style={{ color: '#dc2626', fontSize: '0.86rem' }}>{error}</span>}
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Loading...' : 'View Inquiries'}
              </button>
            </form>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 600, fontSize: '0.9rem' }}>
                  <Database size={18} style={{ color: 'var(--primary)' }} />
                  <span>
                    Storage: {storage === 'mongodb' ? 'MongoDB Connected' : 'Local Fallback (set MONGODB_URI in .env.local)'}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => fetchInquiries(passcode)}
                  style={{ padding: '0.55rem 1.1rem', fontSize: '0.85rem' }}
                >
                  <RefreshCw size={14} /> Refresh ({inquiries.length})
                </button>
              </div>

              {inquiries.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                  No inquiries saved yet. Submit one on the Contact page to see it here.
                </div>
              ) : (
                inquiries.map((item) => (
                  <div key={item._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <span className="pill-tag" style={{ fontSize: '0.76rem' }}>{item.referenceId}</span>
                        <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                          {item.inquiryType}
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                        {(['new', 'reviewed', 'replied'] as InquiryStatus[]).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => updateStatus(item._id, st)}
                            style={{
                              padding: '0.32rem 0.72rem',
                              borderRadius: '999px',
                              fontSize: '0.76rem',
                              fontWeight: 700,
                              textTransform: 'capitalize',
                              border: `1px solid ${item.status === st ? 'var(--primary)' : 'var(--border-strong)'}`,
                              background: item.status === st ? 'var(--primary)' : '#ffffff',
                              color: item.status === st ? '#ffffff' : 'var(--text-body)',
                            }}
                          >
                            {st}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => removeItem(item._id)}
                          aria-label="Delete"
                          style={{
                            padding: '0.35rem 0.55rem',
                            borderRadius: '8px',
                            border: '1px solid var(--border-strong)',
                            color: '#dc2626',
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <div>
                      <h3 className="h3-card">{item.subject}</h3>
                      <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                        {item.name} &bull; {item.email}
                        {item.organization ? ` (${item.organization})` : ''} &bull;{' '}
                        {new Date(item.createdAt).toLocaleString()}
                      </div>
                    </div>

                    <p className="text-body" style={{ whiteSpace: 'pre-wrap' }}>{item.message}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
