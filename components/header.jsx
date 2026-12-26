'use client';

import { useCurrent } from '@/components/current';

export default function Header() {
  const current = useCurrent();
  return (
<>
<a className="skip-link" href="#main">Skip to content</a>

  <header className="site-header">
    <div className="wrap header-inner">
      <a className="logo" href="/" aria-label="Surgehall Athletic Club home">
        <svg viewBox="0 0 52 34" aria-hidden="true"><path className="logo-plate" d="M9 0h43l-9 34H0z" /><path className="logo-beat" d="M5 19h11l4-9 5 16 5-12 3 5h12" /></svg>{' '}
        <span>Surgehall</span>
      </a>{' '}
      <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span></span></button>
      <nav className="site-nav" id="site-nav" aria-label="Main">
        <ul>
          <li><a href="/" {...current("/")}>Home</a></li>
          <li><a href="/#schedule">Schedule</a></li>
          <li><a href="/pricing/" {...current("/pricing/")}>Pricing</a></li>
          <li><a href="/about/" {...current("/about/")}>About</a></li>
          <li><a href="/blog/" {...current("/blog/")}>Blog</a></li>
          <li><a href="/contact/" {...current("/contact/")}>Contact</a></li>
        </ul>
      </nav>
      <div className="header-actions">
        <a className="btn btn--sm" href="/contact/">Free class</a>
      </div>
    </div>
  </header>
</>
  );
}
