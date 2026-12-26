import React, { useRef } from 'react';
import { usePointer } from '../components/usePointer';

export const CtaBanner: React.FC<{ onOpenContact: () => void }> = ({ onOpenContact }) => {
  const box = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  usePointer(
    box,
    (x, y, el) => {
      glow.current!.style.transform = `translate(${x}px, ${y}px)`;
      el.classList.add('near');
    },
    (el) => el.classList.remove('near')
  );
  return (
    <section className="wrap pb-20 pt-4 md:pb-28">
      <div ref={box} className="cta relative isolate overflow-hidden rounded-3xl bg-[#121212] px-6 py-20 text-center text-white md:rounded-[44px] md:py-32">
        {/* Two slow lights along the bottom, and one that follows the mouse. */}
        <div aria-hidden="true" className="cta-drift absolute inset-0 -z-10">
          <span className="cta-a" />
          <span className="cta-b" />
        </div>
        <div ref={glow} aria-hidden="true" className="cta-glow absolute left-0 top-0 -z-10">
          <span />
        </div>
        <h2 className="heading">Have a project in mind?</h2>
        <p className="mx-auto mt-5 max-w-[44ch] text-lg leading-relaxed text-white/90">
          Tell me what you’re making and roughly when you need it. A few lines is enough to start.
        </p>
        <button type="button" onClick={onOpenContact} className="btn mt-9 !bg-accent !px-9 !py-4 !text-[#111] hover:!bg-white">
          Get in touch
        </button>
      </div>
    </section>
  );
};
