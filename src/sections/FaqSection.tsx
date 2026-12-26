import React, { useEffect, useRef, useState } from 'react';
import { FAQS } from '../data/site';

// Computers: point at a question (or Tab to it) and the answer appears beside the list.
// Phones and tablets: tap a question and the answer opens under it.
export const FaqSection: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);
  const [wide, setWide] = useState(false);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const m = window.matchMedia('(min-width: 1024px) and (hover: hover)');
    const set = () => {
      setWide(m.matches);
      setOpen(null);
    };
    set();
    m.addEventListener('change', set);
    return () => m.removeEventListener('change', set);
  }, []);

  return (
    <section id="questions" className="border-t border-line py-24 md:py-32">
      <div className="wrap">
        <h2 className="heading">Before you hire me</h2>
        <div
          className={`mt-10 md:mt-14 ${wide ? 'grid grid-cols-[7fr_5fr] gap-16' : ''}`}
          onKeyDown={(e) => e.key === 'Escape' && setOpen(null)}
          onPointerLeave={() => {
            // Moving the mouse away closes the answer, unless the keyboard is on a question.
            if (wide && !list.current?.contains(document.activeElement)) setOpen(null);
          }}
        >
          <ul ref={list} className="border-b border-line">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className="border-t border-line">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`answer-${i}`}
                      onPointerEnter={(e) => wide && e.pointerType === 'mouse' && setOpen(i)}
                      onFocus={(e) => wide && e.currentTarget.matches(':focus-visible') && setOpen(i)}
                      onBlur={() => wide && setOpen(null)}
                      onClick={() => setOpen(!wide && isOpen ? null : i)}
                      className={`flex w-full items-center justify-between gap-6 py-5 text-left text-xl font-bold tracking-[-0.02em] transition-[color,padding] duration-200 lg:py-6 lg:text-3xl ${
                        wide && open !== null && !isOpen ? 'text-muted' : ''
                      } ${wide && isOpen ? 'pl-4' : ''}`}
                    >
                      {f.q}
                      <span aria-hidden="true" className={`shrink-0 text-2xl font-normal transition-transform duration-200 ${isOpen ? (wide ? 'translate-x-1' : 'rotate-45') : ''}`}>
                        {wide ? '→' : '+'}
                      </span>
                    </button>
                  </h3>
                  {!wide && (
                    <div id={`answer-${i}`} className={`fold ${isOpen ? 'open' : ''}`}>
                      <div>
                        <p className="max-w-[60ch] pb-6 pr-8 text-lg leading-relaxed text-muted">{f.a}</p>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          {wide && (
            <div className="relative">
              {FAQS.map((f, i) => (
                <div
                  key={f.q}
                  id={`answer-${i}`}
                  className={`absolute inset-x-0 top-0 rounded-3xl bg-accent p-9 text-[#111] transition-[opacity,transform] duration-200 ${
                    open === i ? 'opacity-100' : 'invisible translate-y-2 opacity-0'
                  }`}
                >
                  <p className="text-xl font-medium leading-relaxed xl:text-2xl xl:leading-relaxed">{f.a}</p>
                </div>
              ))}
              <p className={`absolute top-6 max-w-[26ch] text-lg text-muted transition-opacity duration-200 ${open === null ? '' : 'opacity-0'}`} aria-hidden={open !== null}>
                Point at a question to see the answer.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
