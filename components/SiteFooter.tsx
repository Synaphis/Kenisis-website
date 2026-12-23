import Link from 'next/link';
import { BrandMark } from './BrandMark';

const pages = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/contact', label: 'Contact' },
];

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="site-footer-top">
      <div className="site-footer-brand-block">
        <Link className="site-footer-brand" href="/" aria-label="Kinesis home">
          <BrandMark className="brand-glyph"/>kinesis
        </Link>
        <p>Training infrastructure for humanoid robots.</p>
      </div>

      <div className="site-footer-meta">
        <div className="site-footer-group">
          <span className="site-footer-label">LOCATIONS</span>
          <p>Lahore, Pakistan<br/>Delaware, USA</p>
        </div>
        <nav className="site-footer-group" aria-label="Company pages">
          <span className="site-footer-label">INFORMATION</span>
          {pages.map((page) => <Link key={page.href} href={page.href}>{page.label}</Link>)}
        </nav>
        <div className="site-footer-group">
          <span className="site-footer-label">CONTACT</span>
          <a href="mailto:info@kinesislaboratories.com">info@kinesislaboratories.com</a>
        </div>
        <div className="site-footer-group">
          <span className="site-footer-label">EARLY ACCESS</span>
          <Link href="/#chapter-9">In development <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </div>
    <div className="site-footer-bottom">
      <span>© {new Date().getFullYear()} Kinesis. All rights reserved.</span>
      <span>KINESIS / PHYSICAL AI</span>
    </div>
  </footer>;
}
