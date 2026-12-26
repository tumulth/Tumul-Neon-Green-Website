import React from 'react';
import { Aurora } from '../components/Aurora';
import { LiftText } from '../components/LiftText';
import { Link } from '../router';

const delay = (s: number) => ({ animationDelay: `${s}s` });

export const Hero: React.FC = () => (
  <section className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-24 text-center">
    <Aurora className="absolute inset-0 opacity-70 dark:opacity-80" />
    <div className="relative w-full">
      <h1 className="text-[clamp(2.15rem,8.1vw,7.25rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.045em]">
        <span className="rise block" style={delay(0.05)}>
          Brands need more
        </span>
        <span className="rise block" style={delay(0.16)}>
          than good design.
        </span>
      </h1>
      <p className="rise mt-7 font-serif text-[clamp(1.6rem,3.6vw,3.1rem)] italic leading-tight tracking-tight sm:mt-9" style={delay(0.28)}>
        <LiftText text="They need a" underlined="point of view." />
      </p>
      <p className="rise mt-8 text-base font-medium sm:text-lg" style={delay(0.4)}>
        Tumul Thakur, brand and website designer in Pune
      </p>
      <div className="rise mt-9" style={delay(0.5)}>
        <Link href="/#selected-work" className="btn !px-9 !py-4">
          Explore work <span aria-hidden="true">↓</span>
        </Link>
      </div>
    </div>
  </section>
);
