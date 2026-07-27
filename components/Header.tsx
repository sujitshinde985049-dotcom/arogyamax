'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/" className="brand" aria-label="Arogyamax home" onClick={() => setOpen(false)}>
          <span className="brand-mark">A</span>
          <span><strong>Arogyamax</strong><small>Care. Consult. Cure.</small></span>
        </Link>
        <button className="menu-btn" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
        <nav className={`main-nav ${open ? 'open' : ''}`} aria-label="Main navigation">
          <Link href="/#services" onClick={() => setOpen(false)}>Services</Link>
          <Link href="/#process" onClick={() => setOpen(false)}>How it works</Link>
          <Link href="/doctors" onClick={() => setOpen(false)}>Find doctors</Link>
          <Link href="/bmi-calculator" onClick={() => setOpen(false)}>BMI calculator</Link>
          <Link href="/book" onClick={() => setOpen(false)}>Book appointment</Link>
        </nav>
        <Link className="btn btn-primary desktop-cta" href="/book">Consult now</Link>
      </div>
    </header>
  );
}


