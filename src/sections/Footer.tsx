import React from 'react';
import { Link } from '../router';

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/#services' },
];
const link = 'py-1 underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current';

export const Footer: React.FC<{ onOpenContact: () => void }> = ({ onOpenContact }) => (
  <footer className="overflow-hidden border-t border-line pb-6 pt-12">
    <div className="wrap">
      <div className="flex flex-col justify-between gap-6 border-b border-line pb-10 text-sm sm:flex-row sm:items-center">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 font-semibold">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={link}>
              {l.label}
            </Link>
          ))}
          <button type="button" onClick={onOpenContact} className={link}>
            Contact
          </button>
        </nav>
        <p className="text-muted">© 2026 Tumul Thakur</p>
      </div>
      <p aria-hidden="true" className="select-none whitespace-nowrap pb-2 pt-8 text-center font-serif text-[clamp(3.3rem,16vw,15.5rem)] italic leading-[0.95] tracking-tight">
        Tumul Thakur
      </p>
    </div>
  </footer>
);
