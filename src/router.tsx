import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';

// Small router: real URLs, real <a href> links, the browser's back and forward buttons,
// and the scroll position restored when you go back.

interface Router {
  path: string;
  go: (to: string) => void;
}

const RouterContext = createContext<Router>({ path: '/', go: () => {} });
export const useRouter = () => useContext(RouterContext);

const clean = (p: string) => p.replace(/\/+$/, '') || '/';
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const scrollToId = (id: string, smooth = true) => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: smooth && !reduce ? 'smooth' : 'instant' });
  // Rows marked data-light flash lime when a link brings you to them (see .lit in index.css).
  document.querySelector('.lit')?.classList.remove('lit');
  if (!el.hasAttribute('data-light')) return;
  const seen = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      el.classList.add('lit');
    },
    { rootMargin: '0px 0px -30% 0px' }
  );
  seen.observe(el);
};

export const RouterProvider: React.FC<{ initialPath: string; children: React.ReactNode }> = ({ initialPath, children }) => {
  const [path, setPath] = useState(clean(initialPath));
  const current = useRef(path);
  current.current = path;
  // What to do with the scroll position once the next page has rendered.
  const pending = useRef<{ y: number } | { id: string } | null>(null);

  useEffect(() => {
    // Old links from before the site had real pages.
    if (window.location.pathname === '/' && /^#(all-)?work$/.test(window.location.hash)) {
      window.history.replaceState(null, '', '/work');
      setPath('/work');
    }
    window.history.scrollRestoration = 'manual';
    const saved = window.history.state?.y;
    if (saved) window.scrollTo(0, saved);
    else if (window.location.hash) scrollToId(window.location.hash.slice(1), false);

    let timer = 0;
    const save = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => window.history.replaceState({ y: window.scrollY }, ''), 150);
    };
    const back = () => {
      window.clearTimeout(timer);
      const next = clean(window.location.pathname);
      const y = window.history.state?.y;
      if (next !== current.current) {
        pending.current = { y: y ?? 0 };
        setPath(next);
      } else if (y !== undefined) window.scrollTo(0, y);
    };
    window.addEventListener('scroll', save, { passive: true });
    window.addEventListener('popstate', back);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', save);
      window.removeEventListener('popstate', back);
    };
  }, []);

  useBrowserLayoutEffect(() => {
    const p = pending.current;
    pending.current = null;
    if (!p) return;
    if ('id' in p) scrollToId(p.id, false);
    else window.scrollTo({ top: p.y, behavior: 'instant' });
  }, [path]);

  const go = useCallback(
    (to: string) => {
      const [target, id] = to.split('#');
      const next = clean(target || path);
      if (next === path) {
        if (id) {
          window.history.replaceState({ y: window.scrollY }, '', `${next}#${id}`);
          scrollToId(id);
        } else {
          window.history.replaceState({ y: 0 }, '', next);
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          window.scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' });
        }
        return;
      }
      window.history.replaceState({ y: window.scrollY }, '');
      window.history.pushState({ y: 0 }, '', to);
      pending.current = id ? { id } : { y: 0 };
      setPath(next);
    },
    [path]
  );

  return <RouterContext.Provider value={{ path, go }}>{children}</RouterContext.Provider>;
};

/** An ordinary link that swaps the page without a reload. Ctrl-click, middle-click and "open in new tab" still work. */
export const Link: React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }> = ({ href, onClick, ...rest }) => {
  const { go } = useRouter();
  return (
    <a
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        go(href);
      }}
      {...rest}
    />
  );
};
