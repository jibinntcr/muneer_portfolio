'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import { siteData } from '@/data/siteData';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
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
          style={{ minHeight: '44px', padding: '0.62rem 1.35rem', fontSize: '0.88rem' }}
        >
          Let&rsquo;s Talk <ArrowRight size={15} />
        </Link>

        <button
          type="button"
          className="mobile-toggle"
          aria-label={open ? 'Close Menu' : 'Open Menu'}
          aria-expanded={open}
          onClick={() => setOpen((p) => !p)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav
        className={`mobile-nav-panel ${open ? 'open' : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!open}
      >
        {siteData.navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`mobile-nav-link ${pathname === item.href ? 'active' : ''}`}
            tabIndex={open ? 0 : -1}
          >
            {item.name}
          </Link>
        ))}
        <Link
          href="/contact"
          className="btn btn-primary"
          style={{ marginTop: '0.65rem', width: '100%' }}
          tabIndex={open ? 0 : -1}
        >
          Let&rsquo;s Talk <ArrowRight size={15} />
        </Link>
      </nav>
    </header>
  );
};
