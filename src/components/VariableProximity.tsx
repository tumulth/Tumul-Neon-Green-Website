import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

// Letters near the mouse get heavier. The old version measured the whole page once per letter on
// every mouse move, which was the main cause of the lag. This one measures each letter once, breaks
// the text into fixed lines so nothing re-wraps, and changes only the letters that need it, once per frame.

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

interface Part {
  text: string;
  from: number;
  to: number;
}

export const VariableProximity: React.FC<{ parts: Part[]; radius?: number; className?: string }> = ({ parts, radius = 130, className = '' }) => {
  const box = useRef<HTMLSpanElement>(null);
  const words = useMemo(() => parts.flatMap((part) => part.text.split(' ').map((text) => ({ text, from: part.from, to: part.to }))), [parts]);
  /** Index of the first word on each line, once the browser has laid the text out. */
  const [breaks, setBreaks] = useState<number[] | null>(null);

  // Find where the lines fall, again whenever the width or the font changes.
  useBrowserLayoutEffect(() => {
    if (breaks) return;
    const starts: number[] = [];
    let top = -Infinity;
    box.current!.querySelectorAll<HTMLElement>('[data-w]').forEach((el, i) => {
      if (el.offsetTop > top + 4) {
        starts.push(i);
        top = el.offsetTop;
      }
    });
    setBreaks(starts);
  }, [breaks]);

  useEffect(() => {
    let width = window.innerWidth;
    const reset = () => setBreaks(null);
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      reset();
    };
    window.addEventListener('resize', onResize);
    document.fonts?.ready.then(reset);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const root = box.current!;
    const canHover = window.matchMedia('(hover: hover)').matches;
    if (!canHover || !breaks) return;

    const letters = Array.from(root.querySelectorAll<HTMLElement>('[data-l]'), (el) => ({
      el,
      from: Number(el.dataset.from),
      to: Number(el.dataset.to),
      x: 0,
      y: 0,
      now: Number(el.dataset.from),
    }));
    let measured = false;
    let mouse = { x: 0, y: 0 };
    let inside = false;
    let frame = 0;

    // Letter positions relative to the box, read in one go before anything is changed.
    const measure = () => {
      const b = root.getBoundingClientRect();
      for (const l of letters) {
        const r = l.el.getBoundingClientRect();
        l.x = r.left - b.left + r.width / 2;
        l.y = r.top - b.top + r.height / 2;
      }
      measured = true;
    };

    const paint = () => {
      frame = 0;
      const b = root.getBoundingClientRect();
      const mx = mouse.x - b.left;
      const my = mouse.y - b.top;
      let moving = false;
      for (const l of letters) {
        const d = inside ? Math.hypot(mx - l.x, my - l.y) : Infinity;
        const near = d < radius * 1.6 ? Math.exp(-((d / (radius / 2)) ** 2) / 2) : 0;
        const goal = l.from + (l.to - l.from) * near;
        let next = l.now + (goal - l.now) * 0.3;
        if (Math.abs(goal - next) < 12) next = goal;
        else moving = true;
        const step = Math.round(next / 10) * 10;
        if (step !== Math.round(l.now / 10) * 10) l.el.style.fontVariationSettings = `'wght' ${step}`;
        l.now = next;
      }
      if (moving) frame = requestAnimationFrame(paint);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const enter = () => {
      if (!measured) measure();
      inside = true;
    };
    const move = (e: PointerEvent) => {
      if (!inside) enter();
      mouse = { x: e.clientX, y: e.clientY };
      queue();
    };
    const leave = () => {
      inside = false;
      queue();
    };
    const area = root.parentElement!;
    area.addEventListener('pointermove', move, { passive: true });
    area.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerleave', leave);
      for (const l of letters) l.el.style.fontVariationSettings = '';
    };
  }, [breaks, radius]);

  const word = (w: (typeof words)[number], i: number) => (
    <span key={i} data-w="" className="inline-block whitespace-nowrap" style={{ fontVariationSettings: `'wght' ${w.from}` }}>
      {Array.from(w.text, (c, j) => (
        <span key={j} data-l="" data-from={w.from} data-to={w.to}>
          {c}
        </span>
      ))}
    </span>
  );

  return (
    <>
      <span className="sr-only">{parts.map((p) => p.text).join(' ')}</span>
      <span
        ref={box}
        aria-hidden="true"
        className={`block ${className}`}
        style={{ fontFamily: "'Roboto Flex', var(--font-sans)", contain: breaks ? 'layout style' : undefined }}
      >
        {breaks
          ? breaks.map((start, n) => (
              <span key={start} className="flex justify-center gap-x-[0.25em]">
                {words.slice(start, breaks[n + 1]).map((w, i) => word(w, start + i))}
              </span>
            ))
          : words.map((w, i) => (
              <React.Fragment key={i}>
                {word(w, i)}{' '}
              </React.Fragment>
            ))}
      </span>
    </>
  );
};
