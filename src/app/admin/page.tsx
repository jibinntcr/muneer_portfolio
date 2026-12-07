'use client';

import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Download,
  Inbox,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import type { IInquiry, InquiryStatus } from '@/models/Inquiry';
import type { ISubscriber } from '@/models/Subscriber';

export default function AdminPortalPage() {
  const [passcode, setPasscode] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [storage, setStorage] = useState('');
  const [activeTab, setActiveTab] = useState<'enquiries' | 'subscribers'>('enquiries');
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [search, setSearch] = useState('');
  const [enquiries, setEnquiries] = useState<IInquiry[]>([]);
  const [subscribers, setSubscribers] = useState<ISubscriber[]>([]);

  const loadAll = async (code: string) => {
    setLoading(true);
    setError('');
    try {
      const [inqRes, subRes] = await Promise.all([
        fetch('/api/inquiries', { headers: { 'x-admin-passcode': code } }),
        fetch('/api/subscribe', { headers: { 'x-admin-passcode': code } }),
      ]);
      const inqData = await inqRes.json();
      if (!inqRes.ok) {
        setError(inqData.error || 'Invalid passcode');
        setUnlocked(false);
        return;
      }
      const subData = subRes.ok ? await subRes.json() : { subscribers: [] };
      setEnquiries(inqData.inquiries || []);
      setSubscribers(subData.subscribers || []);
      setStorage(inqData.storage || '');
      setUnlocked(true);
    } catch {
      setError('Failed to connect to backend API.');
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
      setEnquiries((prev) => prev.map((item) => (item._id === id ? { ...item, status } : item)));
    }
  };

  const removeItem = async (id: string) => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    const res = await fetch(`/api/inquiries/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-passcode': passcode },
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((item) => item._id !== id));
    }
  };

  const counts = useMemo(() => {
    return {
      total: enquiries.length,
      newCount: enquiries.filter((e) => e.status === 'new').length,
      reviewed: enquiries.filter((e) => e.status === 'reviewed').length,
      replied: enquiries.filter((e) => e.status === 'replied').length,
      subscribers: subscribers.length,
    };
  }, [enquiries, subscribers]);

  const filteredEnquiries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q) ||
        item.referenceId.toLowerCase().includes(q) ||
        (item.organization || '').toLowerCase().includes(q)
      );
    });
  }, [enquiries, statusFilter, search]);

  const exportCsv = () => {
    const escapeCsv = (val: string) => `"${String(val || '').replace(/"/g, '""')}"`;
    if (activeTab === 'enquiries') {
      const headers = ['Reference', 'Name', 'Email', 'Phone', 'Organisation', 'Subject', 'Message', 'Status', 'Date'];
      const rows = filteredEnquiries.map((e) =>
        [
          e.referenceId,
          e.name,
          e.email,
          e.phone || '',
          e.organization || '',
          e.subject,
          e.message,
          e.status,
          new Date(e.createdAt).toISOString(),
        ]
          .map(escapeCsv)
          .join(',')
      );
      const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `muneer-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } else {
      const headers = ['Email', 'Source', 'Subscribed Date'];
      const rows = subscribers.map((s) =>
        [s.email, s.source, new Date(s.createdAt).toISOString()].map(escapeCsv).join(',')
      );
      const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `muneer-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1.25rem' }}>
            <div style={{ maxWidth: '700px', display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' }}>
              <span className="pill-tag">Backend Portal</span>
              <h1 className="h1-hero" style={{ fontSize: 'clamp(1.95rem, 3.6vw, 2.8rem)' }}>
                Muneer KH Admin Portal
              </h1>
              <p className="text-body">
                Manage contact enquiries, update follow-up statuses, view newsletter subscribers,
                and export records from MongoDB.
              </p>
            </div>

            {unlocked && (
              <div className="btn-group">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => loadAll(passcode)}
                  disabled={loading}
                >
                  <RefreshCw size={15} /> Refresh
                </button>
                <button type="button" className="btn btn-primary" onClick={exportCsv}>
                  <Download size={15} /> Export CSV
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setUnlocked(false);
                    setPasscode('');
                  }}
                >
                  <LogOut size={15} /> Lock
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          {!unlocked ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                loadAll(passcode);
              }}
              className="card"
              style={{ maxWidth: '460px', marginInline: 'auto', display: 'flex', flexDirection: 'column', gap: '1.15rem', padding: '2.25rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div className="icon-box" style={{ marginBottom: 0, width: '44px', height: '44px' }}>
                  <Lock size={19} />
                </div>
                <div>
                  <h2 className="h3-card">Sign in to Backend Portal</h2>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    Enter your admin passcode to access saved records
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="admin-pass" className="field-label">Admin Passcode</label>
                <input
                  id="admin-pass"
                  type="password"
                  className="field-input"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode (default: muneer2026)"
                  required
                />
              </div>

              {error && (
                <div style={{ color: '#dc2626', fontSize: '0.88rem', fontWeight: 600 }}>{error}</div>
              )}

              <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
                {loading ? 'Verifying...' : 'Open Backend Portal'}
              </button>
            </form>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {/* Storage Status Banner */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.85rem',
                  padding: '0.9rem 1.25rem',
                  borderRadius: '12px',
                  background: storage === 'mongodb' ? '#ecfdf5' : '#fffbeb',
                  border: `1px solid ${storage === 'mongodb' ? '#a7f3d0' : '#fde68a'}`,
                  color: storage === 'mongodb' ? '#065f46' : '#92400e',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Database size={17} />
                  <span>
                    {storage === 'mongodb'
                      ? 'MongoDB Connected — All enquiries and subscribers are persisted in MongoDB.'
                      : 'MongoDB URI not set yet — Add MONGODB_URI in Vercel Environment Variables to persist data in MongoDB Atlas.'}
                  </span>
                </div>
                {storage === 'mongodb' && <CheckCircle2 size={17} />}
              </div>

              {/* KPI Stats Grid */}
              <div className="grid-4">
                <div className="card" style={{ padding: '1.35rem 1.5rem' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Total Enquiries</div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)', marginTop: '0.2rem' }}>{counts.total}</div>
                </div>
                <div className="card" style={{ padding: '1.35rem 1.5rem' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>New / Unread</div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: '#2563eb', marginTop: '0.2rem' }}>{counts.newCount}</div>
                </div>
                <div className="card" style={{ padding: '1.35rem 1.5rem' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Replied</div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: '#059669', marginTop: '0.2rem' }}>{counts.replied}</div>
                </div>
                <div className="card" style={{ padding: '1.35rem 1.5rem' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Subscribers</div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '0.2rem' }}>{counts.subscribers}</div>
                </div>
              </div>

              {/* Tabs */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '0.6rem' }}>
                  <button
                    type="button"
                    className={activeTab === 'enquiries' ? 'btn btn-primary' : 'btn btn-outline'}
                    onClick={() => setActiveTab('enquiries')}
                  >
                    <Inbox size={15} /> Enquiries ({counts.total})
                  </button>
                  <button
                    type="button"
                    className={activeTab === 'subscribers' ? 'btn btn-primary' : 'btn btn-outline'}
                    onClick={() => setActiveTab('subscribers')}
                  >
                    <Users size={15} /> Subscribers ({counts.subscribers})
                  </button>
                </div>

                {activeTab === 'enquiries' && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
                    <div style={{ position: 'relative', minWidth: '240px' }}>
                      <Search
                        size={16}
                        style={{
                          position: 'absolute',
                          left: '0.85rem',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: 'var(--text-muted)',
                        }}
                      />
                      <input
                        type="search"
                        className="field-input"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search enquiries..."
                        style={{ paddingLeft: '2.4rem', minHeight: '44px' }}
                      />
                    </div>
                    {(['all', 'new', 'reviewed', 'replied'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={statusFilter === st ? 'btn btn-primary' : 'btn btn-outline'}
                        style={{ padding: '0.5rem 1rem', minHeight: '42px', fontSize: '0.82rem', textTransform: 'capitalize' }}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Tab Content */}
              {activeTab === 'enquiries' ? (
                filteredEnquiries.length === 0 ? (
                  <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                    <p className="text-body">
                      {enquiries.length === 0
                        ? 'No enquiries yet. Submissions from the Contact page will appear here.'
                        : 'No enquiries match your current search or filter.'}
                    </p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                    {filteredEnquiries.map((item) => (
                      <div key={item._id} className="card" style={{ gap: '0.9rem' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'center' }}>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
                            <span className="pill-tag" style={{ fontSize: '0.76rem' }}>{item.referenceId}</span>
                            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                              {new Date(item.createdAt).toLocaleString()}
                            </span>
                          </div>

                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                            {(['new', 'reviewed', 'replied'] as InquiryStatus[]).map((st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => updateStatus(item._id, st)}
                                style={{
                                  padding: '0.38rem 0.8rem',
                                  borderRadius: '999px',
                                  fontSize: '0.78rem',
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
                              aria-label="Delete enquiry"
                              style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '8px',
                                border: '1px solid var(--border-strong)',
                                color: '#dc2626',
                                display: 'grid',
                                placeItems: 'center',
                              }}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>

                        <div>
                          <h3 className="h3-card">{item.subject}</h3>
                          <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                            <strong style={{ color: 'var(--text-main)' }}>{item.name}</strong> &bull; {item.email}
                            {item.phone ? ` • ${item.phone}` : ''}
                            {item.organization ? ` • ${item.organization}` : ''}
                          </div>
                        </div>

                        <p className="text-body" style={{ whiteSpace: 'pre-wrap', background: 'var(--bg-soft)', padding: '1rem 1.15rem', borderRadius: '10px' }}>
                          {item.message}
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                          <a
                            href={`mailto:${item.email}?subject=${encodeURIComponent(`Re: ${item.subject}`)}`}
                            className="btn btn-outline"
                            style={{ minHeight: '40px', padding: '0.45rem 1rem', fontSize: '0.84rem' }}
                          >
                            <Mail size={14} /> Reply via Email
                          </a>
                          {item.phone && (
                            <a
                              href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-outline"
                              style={{ minHeight: '40px', padding: '0.45rem 1rem', fontSize: '0.84rem' }}
                            >
                              <MessageCircle size={14} /> WhatsApp
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : subscribers.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                  <p className="text-body">No newsletter subscribers yet.</p>
                </div>
              ) : (
                <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem' }}>
                      <thead>
                        <tr style={{ background: 'var(--bg-soft)', textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                          <th style={{ padding: '0.95rem 1.25rem', fontWeight: 700 }}>Email Address</th>
                          <th style={{ padding: '0.95rem 1.25rem', fontWeight: 700 }}>Source</th>
                          <th style={{ padding: '0.95rem 1.25rem', fontWeight: 700 }}>Subscribed On</th>
                        </tr>
                      </thead>
                      <tbody>
                        {subscribers.map((sub) => (
                          <tr key={sub._id} style={{ borderBottom: '1px solid var(--border)' }}>
                            <td style={{ padding: '0.9rem 1.25rem', fontWeight: 600 }}>{sub.email}</td>
                            <td style={{ padding: '0.9rem 1.25rem', color: 'var(--text-muted)' }}>{sub.source}</td>
                            <td style={{ padding: '0.9rem 1.25rem', color: 'var(--text-muted)' }}>
                              {new Date(sub.createdAt).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
