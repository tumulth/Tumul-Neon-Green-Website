import React, { useEffect, useRef, useState } from 'react';
import type { Film } from '../data/projects';
import { Img, imageInfo, imageUrl } from './Img';

const Play = () => (
  <span className="absolute bottom-3 left-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-[#111] transition-transform duration-200 group-hover:scale-110 sm:bottom-5 sm:left-5 sm:h-16 sm:w-16">
    <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true">
      <path d="M7 4.5v15l12-7.5z" />
    </svg>
  </span>
);

/** One video. Only its picture loads with the page; the video itself is fetched when someone presses play. */
// Starting one film stops any other that is still playing with sound.
const pauseOthers = (e: React.SyntheticEvent<HTMLVideoElement>) => {
  document.querySelectorAll<HTMLVideoElement>('video[controls]').forEach((v) => v !== e.currentTarget && v.pause());
};

export const FilmCard: React.FC<{ film: Film; big?: boolean }> = ({ film, big }) => {
  const [playing, setPlaying] = useState(false);
  const sizes = big ? '(min-width: 1440px) 1340px, 94vw' : '(min-width: 768px) 46vw, 90vw';
  const frame = `relative block w-full overflow-hidden rounded-2xl bg-[#0c0c0b] ${film.portrait ? '' : 'aspect-video'}`;
  // Portrait videos keep their own shape, so nothing in the picture is cut off.
  const size = film.portrait && film.poster ? { aspectRatio: `${imageInfo(film.poster).w} / ${imageInfo(film.poster).h}` } : undefined;
  return (
    <figure className={film.portrait ? 'max-w-[440px]' : ''}>
      {!playing ? (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${film.title}`} className={`${frame} group`} style={size}>
          {film.poster ? (
            <Img k={film.poster} alt="" sizes={sizes} className="h-full w-full object-cover" />
          ) : (
            <img src={`https://i.ytimg.com/vi/${film.youtube}/maxresdefault.jpg`} alt="" width={1280} height={720} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          )}
          <Play />
        </button>
      ) : film.src ? (
        <video src={film.src} poster={film.poster && imageUrl(film.poster, 960)} controls autoPlay playsInline onPlay={pauseOthers} className={`${frame} object-contain`} style={size} />
      ) : (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${film.youtube}?autoplay=1&rel=0`}
          title={film.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className={frame}
        />
      )}
      <figcaption className="mt-4 flex items-start justify-between gap-6">
        <div>
          <p className="text-lg font-bold tracking-tight">{film.title}</p>
          <p className="mt-1 max-w-[52ch] text-muted">{film.text}</p>
        </div>
        <span className="shrink-0 pt-1 font-mono text-sm tabular-nums text-muted">{film.length}</span>
      </figcaption>
    </figure>
  );
};

/** A short silent recording that plays only while it is on screen. */
export const Clip: React.FC<{ src: string; poster: string; alt: string; className?: string }> = ({ src, poster, alt, className }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const { w, h } = imageInfo(poster);
  useEffect(() => {
    const video = ref.current!;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.controls = true;
      return;
    }
    const seen = new IntersectionObserver(([e]) => (e.isIntersecting ? video.play().catch(() => {}) : video.pause()), { threshold: 0.3 });
    seen.observe(video);
    return () => seen.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={imageUrl(poster, 480)} width={w} height={h} muted loop playsInline preload="none" aria-label={alt} className={className} />;
};
