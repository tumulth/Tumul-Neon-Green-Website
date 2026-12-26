import React, { useEffect, useRef, useState } from 'react';
import { usePointer } from '../components/usePointer';
import { TESTIMONIALS } from '../data/site';

const STEPS = [
  {
    title: 'We talk first',
    text: 'A short call about what you’re making and who it’s for. Then you get a fixed price and a timeline in writing.',
  },
  {
    title: 'I design it in the open',
    text: 'You see the work while it’s still easy to change, on the real things it will end up on: a shopfront, a phone, an ID card.',
  },
  {
    title: 'You get files that work',
    text: 'Print files for the printer, a live site for the browser, and a guide so the next person can carry on without me.',
  },
];

/**
 * Three steps with a light under the mouse. The line above fills up to wherever the mouse is, and the
 * step you are on lights up. Without a mouse, the step in the middle of the screen is the lit one.
 */
const Steps: React.FC = () => {
  const box = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  const light = (x: number, y: number) => {
    const el = box.current!;
    const cards = el.querySelectorAll<HTMLElement>('.step');
    el.style.setProperty('--fill', String(Math.max(0, Math.min(1, x / el.clientWidth))));
    let on = 0;
    cards.forEach((c, i) => {
      const left = x - c.offsetLeft;
      c.style.setProperty('--x', `${left}px`);
      c.style.setProperty('--y', `${y - c.offsetTop}px`);
      if (left >= 0) on = i;
    });
    if (el.clientWidth >= 700) setStep(on);
  };
  usePointer(
    box,
    (x, y, el) => {
      light(x, y);
      el.classList.add('near');
    },
    (el) => {
      el.classList.remove('near');
      el.style.removeProperty('--fill');
    }
  );

  useEffect(() => {
    const cards = Array.from(box.current!.querySelectorAll('.step'));
    const seen = new IntersectionObserver(
      (entries) => {
        if (box.current!.clientWidth >= 700) return;
        for (const e of entries) if (e.isIntersecting) setStep(cards.indexOf(e.target));
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    cards.forEach((c) => seen.observe(c));
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={box} className="steps relative mt-12 md:mt-16" style={{ '--rest': (step + 0.5) / STEPS.length } as React.CSSProperties}>
      <div aria-hidden="true" className="steps-line max-md:hidden">
        <span />
        <i />
      </div>
      <ol className="grid gap-4 md:mt-9 md:grid-cols-3 md:gap-5">
        {STEPS.map((s, i) => (
          <li key={s.title} className={`step ${i === step ? 'on' : ''}`}>
            <span className="step-number font-serif text-6xl italic leading-none md:text-7xl">{i + 1}</span>
            <h3 className="mt-10 text-2xl font-bold tracking-[-0.02em] md:mt-20">{s.title}</h3>
            <p className="mt-3 max-w-[40ch] leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
};

export const ProcessSection: React.FC = () => {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setOn(e.isIntersecting));
    seen.observe(box.current!);
    return () => seen.disconnect();
  }, []);

  return (
    <section id="process" className="border-t border-line py-24 md:py-32">
      <div className="wrap">
        <h2 className="heading">How a project goes</h2>
        <Steps />
      </div>

      <div className="mt-24 md:mt-32">
        <div className="wrap flex items-center justify-between gap-6">
          <h2 className="font-serif text-3xl italic sm:text-4xl">What clients say</h2>
          <button type="button" onClick={() => setPaused(!paused)} className="pill !px-4 !py-2" aria-label={paused ? 'Play the client quotes' : 'Pause the client quotes'}>
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
        {/* The second copy keeps the loop seamless and is hidden from screen readers. */}
        <div
          ref={box}
          className={`strip-box mt-4 overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] ${on && !paused ? 'on' : ''}`}
        >
          <div className="strip flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex">
                {TESTIMONIALS.map((t) => (
                  <li key={t.author} className="quote mr-5 flex w-[310px] flex-col justify-between gap-8 rounded-3xl border border-line bg-surface p-7 sm:w-[400px]">
                    <blockquote className="font-serif text-xl leading-snug sm:text-2xl">{t.quote}</blockquote>
                    <p className="text-sm">
                      <span className="block font-bold">{t.author}</span>
                      <span className="quote-soft text-muted">{t.work}</span>
                    </p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
