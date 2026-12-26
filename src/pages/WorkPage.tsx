import React, { useState } from 'react';
import { KINDS, PROJECTS, type Kind } from '../data/projects';
import { ProjectTile } from '../sections/SelectedWork';
import { CtaBanner } from '../sections/CtaBanner';

export const WorkPage: React.FC<{ onOpenContact: () => void }> = ({ onOpenContact }) => {
  const [kind, setKind] = useState<Kind | null>(null);
  const shown = PROJECTS.filter((p) => !kind || p.kind === kind);
  return (
    <>
      <section className="wrap pb-24 pt-32 md:pb-32 md:pt-44">
        <h1 className="text-[clamp(3rem,9vw,8rem)] font-extrabold leading-none tracking-[-0.045em]">All work</h1>
        <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-muted md:text-xl">
          Websites, brand identities, videos, social media and one very detailed calendar, for companies in Pune, Mumbai and the UK.
        </p>
        <div className="mt-10 flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
          {[null, ...KINDS].map((k) => (
            <button key={k ?? 'all'} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className="pill">
              {k ?? 'Everything'}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {shown.length} projects shown
        </p>
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-20">
          {shown.map((p) => (
            <ProjectTile key={p.id} p={p} level="h2" />
          ))}
        </div>
      </section>
      <CtaBanner onOpenContact={onOpenContact} />
    </>
  );
};
