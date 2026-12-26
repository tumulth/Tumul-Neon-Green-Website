import React, { useEffect, useRef } from 'react';

// The serif line in the hero. Letters near the mouse rise, grow and lean away from it, and the
// lime underline bends towards it like a string. Everything springs back when the mouse leaves.
// Positions are measured once; after that only transforms change, so the page never re-lays out.

const RADIUS = 130;

interface Letter {
  el: HTMLElement;
  x: number;
  y: number;
  /** How lifted it is now, and how fast that is changing. */
  v: number;
  dv: number;
}

export const LiftText: React.FC<{ text: string; underlined: string; className?: string }> = ({ text, underlined, className = '' }) => {
  const box = useRef<HTMLSpanElement>(null);
  const line = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = box.current!;
    const area = root.closest('section')!;
    const path = line.current!;
    const underline = path.ownerSVGElement!.parentElement!;
    let letters: Letter[] = [];
    let string = { left: 0, right: 0, y: 0 };
    let mouse: { x: number; y: number } | null = null;
    const bend = { x: 50, y: 0, dy: 0 };
    let frame = 0;

    const measure = () => {
      const b = root.getBoundingClientRect();
      letters = Array.from(root.querySelectorAll<HTMLElement>('[data-l]'), (el) => {
        el.style.transform = '';
        const r = el.getBoundingClientRect();
        return { el, x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2, v: 0, dv: 0 };
      });
      const u = underline.getBoundingClientRect();
      string = { left: u.left - b.left, right: u.right - b.left, y: u.bottom - b.top };
    };

    const paint = () => {
      frame = 0;
      let moving = false;
      const b = mouse && root.getBoundingClientRect();
      const mx = b ? mouse!.x - b.left : 0;
      const my = b ? mouse!.y - b.top : 0;
      for (const l of letters) {
        const d = b ? Math.hypot(mx - l.x, (my - l.y) * 0.9) : Infinity;
        const goal = d < RADIUS * 2 ? Math.exp(-((d / (RADIUS * 0.6)) ** 2) / 2) : 0;
        l.dv = (l.dv + (goal - l.v) * 0.16) * 0.72;
        l.v += l.dv;
        if (Math.abs(goal - l.v) < 0.003 && Math.abs(l.dv) < 0.003) {
          l.v = goal;
          l.dv = 0;
        } else moving = true;
        const lean = b ? Math.max(-1, Math.min(1, (l.x - mx) / RADIUS)) : 0;
        l.el.style.transform = l.v ? `translateY(${(-0.2 * l.v).toFixed(3)}em) rotate(${(lean * 16 * l.v).toFixed(2)}deg) scale(${(1 + 0.24 * l.v).toFixed(3)})` : '';
      }
      // The underline: pulled towards the mouse when it is close.
      const width = string.right - string.left;
      const over = b && mx > string.left - 30 && mx < string.right + 30 && Math.abs(my - string.y) < 90;
      const pull = over ? Math.max(-15, Math.min(15, (my - string.y) * 0.45)) : 0;
      if (over) bend.x += (Math.max(8, Math.min(92, ((mx - string.left) / width) * 100)) - bend.x) * 0.3;
      bend.dy = (bend.dy + (pull - bend.y) * 0.2) * 0.8;
      bend.y += bend.dy;
      if (Math.abs(pull - bend.y) < 0.05 && Math.abs(bend.dy) < 0.05) {
        bend.y = pull;
        bend.dy = 0;
      } else moving = true;
      path.setAttribute('d', `M0 20Q${bend.x.toFixed(1)} ${(20 + bend.y * 2).toFixed(2)} 100 20`);
      if (moving) frame = requestAnimationFrame(paint);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (!letters.length) measure();
      mouse = { x: e.clientX, y: e.clientY };
      queue();
    };
    const leave = () => {
      mouse = null;
      queue();
    };
    const forget = () => {
      letters = [];
    };
    area.addEventListener('pointermove', move, { passive: true });
    area.addEventListener('pointerleave', leave);
    window.addEventListener('resize', forget);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerleave', leave);
      window.removeEventListener('resize', forget);
    };
  }, []);

  const words = (s: string) =>
    s.split(' ').map((w, i) => (
      <React.Fragment key={i}>
        {i > 0 && ' '}
        <span className="inline-block whitespace-nowrap">
          {Array.from(w, (c, j) => (
            <span key={j} data-l="" className="inline-block origin-bottom">
              {c}
            </span>
          ))}
        </span>
      </React.Fragment>
    ));

  return (
    <>
      <span className="sr-only">{`${text} ${underlined}`}</span>
      <span ref={box} aria-hidden="true" className={className}>
        {words(text)}{' '}
        <span className="relative inline-block">
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute bottom-[calc(-0.06em-20px)] left-0 h-10 w-full overflow-visible">
            <path ref={line} d="M0 20Q50 20 100 20" fill="none" stroke="#C8FF00" strokeWidth="3.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="relative">{words(underlined)}</span>
        </span>
      </span>
    </>
  );
};
