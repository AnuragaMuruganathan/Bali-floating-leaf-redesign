'use client';

import { useEffect, useState } from 'react';

const links = [
  ['Host a retreat', '#host'],
  ['Retreats', '#retreats'],
  ['Experience', '#experience'],
  ['Facilities', '#facilities'],
  ['Our values', '#values'],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const escape = event => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, []);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${open ? ' menu-open' : ''}`}>
      <div className="header-inner">
        <a className="brand" href="/" aria-label="Floating Leaf home" onClick={close}>
          <img src="/images/floating-leaf-logo.webp" width="86" height="66" alt="Floating Leaf Eco-Luxury Retreat" />
        </a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(value => !value)}>
          <span>{open ? 'Close' : 'Menu'}</span>
          <span className="menu-lines" aria-hidden="true"><i /><i /></span>
        </button>
        <nav id="site-navigation" className="site-nav" aria-label="Primary navigation">
          <div className="nav-links">
            {links.map(([label, href]) => <a key={href} href={href} onClick={close}>{label}</a>)}
          </div>
          <a className="button button-small button-light" href="#contact" onClick={close}>Book a consultation</a>
        </nav>
      </div>
    </header>
  );
}
