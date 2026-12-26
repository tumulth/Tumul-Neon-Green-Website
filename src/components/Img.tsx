import React from 'react';
import images from '../data/images.json';

interface Size {
  w: number;
  h: number;
  c: string;
  s: number[];
}
const DATA = images as unknown as Record<string, Size>;

export const imageInfo = (k: string): Size => {
  const info = DATA[k];
  if (!info) throw new Error(`No picture called "${k}". Add it to scripts/images.mjs and run npm run images.`);
  return info;
};

export const imageUrl = (k: string, width: number) => {
  const { s } = imageInfo(k);
  return `/img/${k}-${s.find((x) => x >= width) ?? s[s.length - 1]}.webp`;
};

interface ImgProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  k: string;
  alt: string;
  /** How wide the picture is on screen, in CSS terms, so the browser downloads the right file. */
  sizes: string;
  priority?: boolean;
}

/** A picture that knows its own size (no jumping while loading) and sends each screen the smallest file that looks sharp. */
export const Img: React.FC<ImgProps> = ({ k, alt, sizes, priority, style, ...rest }) => {
  const { w, h, c, s } = imageInfo(k);
  return (
    <img
      src={imageUrl(k, 960)}
      srcSet={s.map((x) => `/img/${k}-${x}.webp ${x}w`).join(', ')}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      style={{ backgroundColor: c, ...style }}
      {...rest}
    />
  );
};
