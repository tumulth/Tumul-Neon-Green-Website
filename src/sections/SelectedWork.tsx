import React from 'react';
import { Img } from '../components/Img';
import { getProject, type Project } from '../data/projects';
import { Link } from '../router';

const pick = (ids: string[]) => ids.map((id) => getProject(id)!);
const FEATURED = pick(['subculture', 'bimacme-website', 'mi-cocina', 'krisala-hiranandani']);
const ALSO = pick(['tellerra-agri', 'social-media-creatives', 'mi-cocina-calendar', 'bimacme-videos']);

// Website pictures keep their left edge when cropped, because that is where the headline is.
const edge = (p: Project) => (p.kind === 'Websites' && p.id !== 'subculture' ? 'object-left-top' : 'object-top');

const StackCard: React.FC<{ p: Project; i: number }> = ({ p, i }) => (
  <li className="stack-card" style={{ '--i': i } as React.CSSProperties}>
    <article className="group relative grid overflow-hidden rounded-3xl border border-line bg-surface lg:min-h-[min(560px,68vh)] lg:grid-cols-[5fr_7fr]">
      <div className="order-2 flex flex-col justify-between gap-8 p-6 sm:p-9 lg:order-1 lg:p-10">
        <p className="flex justify-between gap-4 text-sm text-muted">
          <span>
            {p.discipline}
            {p.place && `, ${p.place}`}
          </span>
          <span className="tabular-nums">{p.year}</span>
        </p>
        <div>
          <h3 className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl xl:text-5xl">
            <Link href={`/work/${p.id}`} className="after:absolute after:inset-0">
              {p.title}
            </Link>
          </h3>
          <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-muted sm:text-lg">{p.intro}</p>
        </div>
        <p className="text-sm font-bold">
          See the project{' '}
          <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1.5">
            →
          </span>
        </p>
      </div>
      <div className="order-1 aspect-[16/10] overflow-hidden lg:order-2 lg:aspect-auto">
        <Img
          k={(p.card ?? p.hero).k}
          alt={(p.card ?? p.hero).alt}
          sizes="(min-width: 1024px) 56vw, 92vw"
          className={`h-full w-full object-cover ${edge(p)}`}
        />
      </div>
    </article>
  </li>
);

export const ProjectTile: React.FC<{ p: Project; level?: 'h2' | 'h3' }> = ({ p, level: H = 'h3' }) => (
  <article className="group relative">
    <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-line">
      <Img
        k={(p.card ?? p.hero).k}
        alt={(p.card ?? p.hero).alt}
        sizes="(min-width: 768px) 46vw, 92vw"
        className={`h-full w-full object-cover ${edge(p)} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
      />
    </div>
    <div className="mt-5 flex items-baseline justify-between gap-4">
      <H className="text-2xl font-bold tracking-[-0.02em]">
        <Link href={`/work/${p.id}`} className="after:absolute after:inset-0">
          {p.title}
        </Link>
      </H>
      <span className="shrink-0 text-sm text-muted">
        {p.discipline}, <span className="tabular-nums">{p.year}</span>
      </span>
    </div>
    <p className="mt-2 max-w-[56ch] text-muted">{p.intro}</p>
  </article>
);

export const SelectedWork: React.FC = () => (
  <section id="selected-work" className="wrap py-24 md:py-32">
    <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end md:mb-14">
      <h2 className="heading">Selected work</h2>
      <Link href="/work" className="btn self-start sm:self-auto">
        Show all work <span aria-hidden="true">→</span>
      </Link>
    </div>
    <ol className="grid gap-6 lg:gap-10">
      {FEATURED.map((p, i) => (
        <StackCard key={p.id} p={p} i={i} />
      ))}
    </ol>
    <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-8">
      {ALSO.map((p) => (
        <ProjectTile key={p.id} p={p} />
      ))}
    </div>
  </section>
);
