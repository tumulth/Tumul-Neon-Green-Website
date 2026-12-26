import React from 'react';
import { Img } from '../components/Img';
import { SERVICES } from '../data/site';
import { getProject } from '../data/projects';
import { Link } from '../router';

// Hovering another row takes the light away from the one a link lit up.
const onlyThis = (e: React.PointerEvent<HTMLElement>) => {
  const lit = e.pointerType === 'mouse' && document.querySelector('.light-row.lit');
  if (lit && lit !== e.currentTarget) lit.classList.remove('lit');
};

export const Services: React.FC = () => (
  <section id="services" className="border-t border-line py-24 md:py-32">
    <div className="wrap">
      <h2 className="heading">What I do</h2>
      <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-muted">
        Six things, and most clients end up using two or three. Each one has a project next to it so you can see what it looks like finished.
      </p>
      <ul className="mt-12 border-b border-line md:mt-16">
        {SERVICES.map((s) => {
          const p = getProject(s.project)!;
          const picture = p.card ?? p.hero;
          return (
            <li key={s.id} id={s.id} data-light="" onPointerEnter={onlyThis} className="light-row grid scroll-mt-[20vh] gap-x-10 gap-y-5 border-t border-line py-8 md:grid-cols-[3fr_5fr_4fr] md:items-center md:py-10">
              <h3 className="light-name text-2xl font-bold tracking-[-0.02em] lg:text-3xl">{s.name}</h3>
              <div>
                <p className="max-w-[50ch] text-base leading-relaxed lg:text-lg">{s.text}</p>
                <p className="light-soft mt-2 text-sm text-muted">{s.includes}</p>
              </div>
              <Link href={`/work/${p.id}`} className="group flex items-center gap-5 md:justify-self-end">
                <span className="block aspect-[4/3] w-32 shrink-0 overflow-hidden rounded-xl border border-line lg:w-40">
                  <Img k={picture.k} alt="" sizes="160px" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                </span>
                <span className="text-sm md:w-36">
                  <span className="light-soft block text-muted">Example</span>
                  <span className="mt-0.5 block font-bold underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">{p.title}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);
