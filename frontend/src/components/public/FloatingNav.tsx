'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X, ChevronDown } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/programs', label: 'Programmes' },
  { href: '/subjects', label: 'Subjects' },
  { href: '/jamb', label: 'CBT & Exam Prep' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
];

export default function FloatingNav() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const active = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <header className="tb-nav-shell">
        <nav className={`tb-floating-nav ${scrolled ? 'tb-nav-scrolled' : ''}`} aria-label="Main navigation">
          <Link href="/" className="tb-brand" aria-label="Tops Bound Elevation Tutors home">
            <span className="tb-brand-mark"><img src="/logo.png" alt="Tops Bound Elevation Tutors logo" /></span>
            <span className="tb-brand-copy">
              <strong>TOPS BOUND</strong>
              <small>ELEVATION TUTORS</small>
            </span>
          </Link>

          <div className="tb-desktop-links">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={`tb-nav-link ${active(link.href) ? 'is-active' : ''}`}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="tb-nav-actions">
            <Link href="/login" className="tb-login-link">Sign in</Link>
            <Link href="/register" className="tb-apply-button">Apply now <ArrowUpRight size={16} /></Link>
          </div>

          <button className="tb-mobile-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {open && <button className="tb-mobile-backdrop" aria-label="Close navigation" onClick={() => setOpen(false)} />}
      <aside className={`tb-mobile-panel ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="tb-mobile-panel-head">
          <span className="tb-mobile-label">Explore Tops Bound</span>
          <ChevronDown size={17} />
        </div>
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} tabIndex={open ? 0 : -1} className={`tb-mobile-link ${active(link.href) ? 'is-active' : ''}`}>
            {link.label}<ArrowUpRight size={15} />
          </Link>
        ))}
        <div className="tb-mobile-actions">
          <Link href="/login" tabIndex={open ? 0 : -1} className="tb-mobile-signin">Sign in</Link>
          <Link href="/register" tabIndex={open ? 0 : -1} className="tb-apply-button">Apply now <ArrowUpRight size={16} /></Link>
        </div>
      </aside>
    </>
  );
}
