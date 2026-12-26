import React, { useEffect, useState } from 'react';
import { Link, useRouter } from '../router';
import { ThemeToggle } from './ThemeToggle';

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'All work', href: '/work' },
  { label: 'Services', href: '/#services' },
];

export const Navigation: React.FC<{ onOpenContact: () => void }> = ({ onOpenContact }) => {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isHere = (href: string) => (href === '/' ? path === '/' : href === '/work' && path.startsWith('/work'));

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${scrolled || open ? 'border-line bg-paper' : 'border-transparent'}`}>
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link href="/" onClick={() => setOpen(false)} className="whitespace-nowrap font-serif text-[1.7rem] italic leading-none tracking-tight sm:text-3xl">
          Tumul Thakur
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isHere(l.href) ? 'page' : undefined}
              className="border-b-2 border-transparent py-1 text-sm font-semibold transition-colors hover:border-ink aria-[current]:border-ink dark:aria-[current]:border-accent"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <button type="button" onClick={onOpenContact} className="btn hidden !px-5 !py-3 sm:inline-flex">
            Get in touch
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center md:hidden"
          >
            <span className="relative block h-3.5 w-6">
              <span className={`absolute left-0 top-0 h-0.5 w-6 bg-ink transition-transform duration-200 ${open ? 'translate-y-[6px] rotate-45' : ''}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-6 bg-ink transition-transform duration-200 ${open ? '-translate-y-[6px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-paper px-6 pb-8 pt-2 md:hidden">
          <nav aria-label="Main" className="flex flex-col">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isHere(l.href) ? 'page' : undefined}
                className="border-b border-line py-4 text-xl font-bold tracking-tight"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenContact();
            }}
            className="btn mt-6 w-full"
          >
            Get in touch
          </button>
        </div>
      )}
    </header>
  );
};
