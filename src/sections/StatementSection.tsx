import React from 'react';
import { VariableProximity } from '../components/VariableProximity';
import { SERVICES } from '../data/site';
import { Link } from '../router';

const PARTS = [
  { text: 'I’m Tumul Thakur, a designer helping businesses turn their ideas into', from: 350, to: 950 },
  { text: 'brands people remember.', from: 800, to: 1000 },
];

export const StatementSection: React.FC = () => (
  <section className="border-y border-line py-24 text-center md:py-36">
    <div className="wrap">
      <p className="font-serif text-4xl italic text-muted sm:text-6xl">Hallo!</p>
      <h2 className="mx-auto mt-10 max-w-[1080px] text-[clamp(1.9rem,4.9vw,4.25rem)] leading-[1.2] tracking-[-0.02em] md:mt-12">
        <VariableProximity parts={PARTS} />
      </h2>
      <p className="mx-auto mt-8 max-w-[46ch] text-lg leading-relaxed text-muted md:mt-10 md:text-xl">
        I make the logo, the website, the posts and the print, so they all look like they came from the same place.
      </p>
      <ul className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-2.5 md:mt-12" aria-label="What I do">
        {SERVICES.map((s) => (
          <li key={s.id}>
            <Link href={`/#${s.id}`} className="pill">
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
