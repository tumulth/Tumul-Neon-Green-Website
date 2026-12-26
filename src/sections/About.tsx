import React from 'react';
import { AWARD, EDUCATION, EXPERIENCE, SITE } from '../data/site';
import { Img } from '../components/Img';

export const About: React.FC = () => (
  <section id="about" className="border-t border-line py-24 md:py-32">
    <div className="wrap">
      {/* The portrait sits on the right because it looks left, towards the text. It takes the height of the text beside it. */}
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-24">
        <div className="flex flex-col justify-between gap-10 lg:py-3">
          <div>
            <span className="eyebrow">Who am I</span>
            <h2 className="heading">
              Designing in Pune <span className="font-normal text-muted">since 2020</span>
            </h2>
          </div>
          <div className="flex max-w-[56ch] flex-col gap-5 text-lg leading-relaxed">
            <p>
              I studied Visual Communication at MIT World Peace University in Pune, then worked in studios: video and graphics at House of Content, and brand
              books, a township launch and a lot of daily social media at Bandish Studios.
            </p>
            <p>
              Since September 2025 I’ve worked for myself. Bimacme came for a logo, and now I look after their website and LinkedIn videos too. I’ve also designed and
              built the websites for Subculture in Aundh and Mi Cocina in Baner.
            </p>
            <p>I like jobs where the same idea has to survive on a shopfront, a phone and a coffee cup.</p>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {SITE.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="me noreferrer" className="pill">
                  {s.label}&nbsp;<span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative max-lg:order-first max-lg:max-w-[520px] lg:min-h-[640px]">
          <Img
            k="tumul/portrait"
            alt="Tumul Thakur, brand and website designer in Pune"
            sizes="(min-width: 1024px) 46vw, 92vw"
            className="h-auto w-full rounded-3xl object-cover object-[50%_30%] lg:absolute lg:inset-0 lg:h-full"
          />
        </div>
      </div>

      <div className="mt-20 grid gap-x-16 gap-y-8 md:mt-28 lg:grid-cols-[1fr_2fr]">
        <div>
          <h3 className="text-2xl font-bold tracking-[-0.02em] md:text-3xl">Where I’ve worked</h3>
          <p className="mt-4 max-w-[34ch] leading-relaxed text-muted">{AWARD}</p>
        </div>
        <ul className="border-b border-line">
          {[...EXPERIENCE, EDUCATION].map((j) => (
            <li key={j.company + j.role} className="grid gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[1.2fr_1fr_11rem] sm:items-baseline">
              <p className="font-bold">{j.role}</p>
              <p className="text-muted">{j.company}</p>
              <p className="text-sm tabular-nums text-muted sm:text-right">{j.years}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
