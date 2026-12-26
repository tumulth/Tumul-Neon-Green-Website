import React from 'react';
import { Link } from '../router';

export const NotFound: React.FC = () => (
  <section className="wrap flex min-h-[80dvh] flex-col items-start justify-center py-32">
    <h1 className="heading">This page isn’t here</h1>
    <p className="mt-5 max-w-[46ch] text-lg text-muted">The link may be old, or the address has a typo. All the projects are on the work page.</p>
    <div className="mt-9 flex flex-wrap gap-3">
      <Link href="/work" className="btn">
        See all work
      </Link>
      <Link href="/" className="pill !px-7">
        Go home
      </Link>
    </div>
  </section>
);
