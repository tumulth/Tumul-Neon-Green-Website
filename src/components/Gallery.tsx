import React, { useRef, useState } from 'react';
import type { Picture } from '../data/projects';
import { Img } from './Img';

/** A wall of small pictures. Clicking one opens it large; arrow keys or the buttons move through the set. */
export const Gallery: React.FC<{ pictures: Picture[] }> = ({ pictures }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState<number | null>(null);
  const step = (n: number) => setAt((i) => (i === null ? null : (i + n + pictures.length) % pictures.length));
  const now = at === null ? null : pictures[at];
  const round = 'flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl text-white hover:bg-white/25';

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        {pictures.map((p, i) => (
          <li key={p.k}>
            <button
              type="button"
              onClick={() => {
                setAt(i);
                dialog.current!.showModal();
              }}
              aria-label={`Enlarge: ${p.alt}`}
              className="group block w-full text-left"
            >
              <span className="block overflow-hidden rounded-lg">
                <Img k={p.k} alt={p.alt} sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 44vw" className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]" />
              </span>
              {p.caption && <span className="mt-3 block text-sm text-muted">{p.caption}</span>}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Picture viewer"
        onClose={() => setAt(null)}
        onClick={(e) => {
          if (!(e.target as HTMLElement).closest('button, img')) dialog.current!.close();
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent"
      >
        {now && (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8">
            <Img key={now.k} k={now.k} alt={now.alt} sizes="90vw" priority className="min-h-0 w-auto max-w-full flex-shrink rounded-md object-contain" />
            <div className="flex w-full max-w-xl shrink-0 items-center justify-between gap-4 text-white">
              <button type="button" onClick={() => step(-1)} aria-label="Previous picture" className={round}>←</button>
              <p className="text-center text-sm" aria-live="polite">{now.caption ?? `${at! + 1} of ${pictures.length}`}</p>
              <button type="button" onClick={() => step(1)} aria-label="Next picture" className={round}>→</button>
            </div>
            <button type="button" onClick={() => dialog.current!.close()} aria-label="Close" className={`${round} absolute right-4 top-4 !bg-black/60`}>✕</button>
          </div>
        )}
      </dialog>
    </>
  );
};
