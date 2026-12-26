import React from 'react';
import { Clip, FilmCard } from '../components/Films';
import { Gallery } from '../components/Gallery';
import { Img, imageInfo } from '../components/Img';
import { PROJECTS, type Chapter, type Picture, type Project } from '../data/projects';
import { Link } from '../router';

const SIZES = {
  wide: '(min-width: 1440px) 1344px, 94vw',
  pair: '(min-width: 768px) 46vw, 92vw',
  three: '(min-width: 768px) 30vw, 92vw',
};
const PER_ROW = { wide: 1, pair: 2, three: 3 };

// Each picture's width follows its shape, so everything in a row comes out the same height.
const shape = (k: string) => {
  const { w, h } = imageInfo(k);
  return w / h;
};

const Figure: React.FC<{ picture: Picture; sizes: string }> = ({ picture, sizes }) => (
  <figure className="min-w-0 md:basis-0" style={{ flexGrow: shape(picture.k) }}>
    <Img k={picture.k} alt={picture.alt} sizes={sizes} className="h-auto w-full rounded-2xl border border-line" />
    {picture.caption && <figcaption className="mt-3 text-sm text-muted">{picture.caption}</figcaption>}
  </figure>
);

const Media: React.FC<{ chapter: Chapter }> = ({ chapter }) => {
  const { layout = 'wide', pictures = [], films = [], clip } = chapter;

  if (films.length)
    return (
      <div className={`grid gap-x-8 gap-y-12 ${films.length === 3 ? 'md:grid-cols-3' : films.length > 1 ? 'md:grid-cols-2' : ''}`}>
        {films.map((f) => (
          <FilmCard key={f.title} film={f} big={films.length === 1} />
        ))}
      </div>
    );

  if (layout === 'gallery') return <Gallery pictures={pictures} />;

  if (layout === 'phones') {
    const phone = 'h-auto w-[62vw] max-w-[300px] shrink-0 snap-center rounded-[2rem] border-[6px] border-[#1c1c1a] sm:w-[250px] lg:w-full lg:shrink';
    return (
      <div className="-mx-6 flex snap-x gap-5 overflow-x-auto px-6 pb-4 md:-mx-12 md:px-12 lg:mx-0 lg:justify-center lg:gap-8 lg:overflow-visible lg:px-0" tabIndex={0} role="group" aria-label="Phone screens">
        {clip && <Clip {...clip} className={phone} />}
        {pictures.map((p) => (
          <Img key={p.k} k={p.k} alt={p.alt} sizes="300px" className={phone} />
        ))}
      </div>
    );
  }

  const n = PER_ROW[layout];
  const rows = Array.from({ length: Math.ceil(pictures.length / n) }, (_, i) => pictures.slice(i * n, i * n + n));
  return (
    <div className="flex flex-col gap-5 md:gap-6">
      {rows.map((row) => (
        <div key={row[0].k} className="flex flex-col gap-5 md:flex-row md:gap-6">
          {row.map((p) => (
            <Figure key={p.k} picture={p} sizes={SIZES[layout]} />
          ))}
        </div>
      ))}
    </div>
  );
};

const Block: React.FC<{ title: string; text: string[]; children?: React.ReactNode }> = ({ title, text, children }) => (
  <section className="wrap mt-24 md:mt-36">
    <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12">
      <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] md:text-4xl lg:col-span-5">{title}</h2>
      <div className="flex max-w-[62ch] flex-col gap-4 text-lg leading-relaxed lg:col-span-7">
        {text.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>
    </div>
    {children && <div className="mt-10 md:mt-14">{children}</div>}
  </section>
);

export const ProjectPage: React.FC<{ project: Project; onOpenContact: () => void }> = ({ project: p, onOpenContact }) => {
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  const nextPicture = next.card ?? next.hero;
  const facts = [
    p.concept ? { label: 'Client', value: 'None, this is a concept' } : { label: 'Client', value: p.client },
    ...(p.place ? [{ label: 'Where', value: p.place }] : []),
    { label: 'Year', value: p.year },
    { label: 'What I did', value: p.did.join(', ') },
    ...(p.agency ? [{ label: 'Made at', value: p.agency }] : []),
  ];

  return (
    <article className="pt-28 md:pt-36">
      <header className="wrap">
        <Link href="/work" className="text-sm font-semibold text-muted underline decoration-transparent underline-offset-4 hover:text-ink hover:decoration-current">
          <span aria-hidden="true">←</span> All work
        </Link>
        <h1 className="mt-6 text-[clamp(2.6rem,8vw,7rem)] font-extrabold leading-[0.98] tracking-[-0.045em]">{p.title}</h1>
        <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <p className="max-w-[40ch] text-xl leading-relaxed text-muted md:text-2xl md:leading-relaxed">{p.intro}</p>
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener" className="btn self-start lg:self-auto">
              Visit {new URL(p.liveUrl).hostname.replace('subculture-website-03out.vercel.app', 'the live site')} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-6 md:mt-14 md:flex md:justify-between">
          {facts.map((f) => (
            <div key={f.label} className="md:max-w-[17rem]">
              <dt className="text-sm text-muted">{f.label}</dt>
              <dd className="mt-1 font-semibold leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="wrap mt-10 md:mt-14">
        <Img k={p.hero.k} alt={p.hero.alt} sizes={SIZES.wide} priority className="h-auto w-full rounded-2xl border border-line md:rounded-3xl" />
      </div>

      <Block title="The brief" text={p.brief} />
      {p.chapters.map((c) => (
        <Block key={c.title} title={c.title} text={c.text}>
          <Media chapter={c} />
        </Block>
      ))}

      {(p.colours || p.type) && (
        <Block title="Colour and type" text={p.type ? [p.type] : []}>
          {p.colours && (
            <ul className="flex flex-col overflow-hidden rounded-2xl border border-line md:h-64 md:flex-row">
              {p.colours.map((c) => {
                const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.hex.slice(i, i + 2), 16));
                const dark = r * 0.299 + g * 0.587 + b * 0.114 < 140;
                return (
                  <li key={c.hex} className="flex flex-1 flex-col justify-end gap-0.5 p-5 pt-12 transition-[flex-grow] duration-300 md:hover:grow-[1.4]" style={{ backgroundColor: c.hex, color: dark ? '#fff' : '#111' }}>
                    <span className="font-bold">{c.name}</span>
                    <span className="font-mono text-sm">{c.hex}</span>
                    <span className="text-sm">{c.use}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </Block>
      )}

      <section className="wrap mt-24 md:mt-36">
        <div className="rounded-3xl bg-accent px-6 py-12 text-[#111] md:px-14 md:py-20">
          <h2 className="text-base font-semibold">Where it ended up</h2>
          <p className="mt-4 max-w-[30ch] text-2xl font-bold leading-[1.2] tracking-[-0.02em] md:text-4xl md:leading-[1.15]">{p.result}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener" className="btn !bg-[#111] !text-white hover:!bg-white hover:!text-[#111]">
                See it live <span aria-hidden="true">↗</span>
              </a>
            )}
            <button type="button" onClick={onOpenContact} className="pill !border-[#111]/30 !px-7 hover:!border-[#111]">
              Ask me about it
            </button>
          </div>
        </div>
      </section>

      <Link href={`/work/${next.id}`} className="group mt-24 block border-t border-line md:mt-36">
        <div className="wrap grid items-center gap-8 py-12 md:grid-cols-2 md:py-16">
          <div>
            <p className="text-muted">Next project</p>
            <p className="mt-2 text-4xl font-bold tracking-[-0.03em] md:text-6xl">
              {next.title}{' '}
              <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </p>
          </div>
          <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-line">
            <Img k={nextPicture.k} alt="" sizes={SIZES.pair} className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]" />
          </div>
        </div>
      </Link>
    </article>
  );
};
