'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import { siteData } from '@/data/siteData';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand-logo">
          <span className="brand-badge">MK</span>
          <span>{siteData.personal.fullName}</span>
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          {siteData.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${pathname === item.href ? 'active' : ''}`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="btn btn-primary header-cta-desktop"
          style={{ padding: '0.68rem 1.35rem', fontSize: '0.88rem' }}
        >
          Let&rsquo;s Talk <ArrowRight size={15} />
        </Link>

        <button
          type="button"
          className="mobile-toggle"
          aria-label="Toggle Menu"
          onClick={() => setOpen((p) => !p)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="mobile-nav-panel">
          {siteData.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${pathname === item.href ? 'active' : ''}`}
              style={{ paddingBlock: '0.35rem', fontSize: '1.05rem' }}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
            Let&rsquo;s Talk <ArrowRight size={15} />
          </Link>
        </div>
      )}
    </header>
  );
};
