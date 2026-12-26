import React, { useEffect, useRef, useState } from 'react';
import { SERVICES, SITE } from '../data/site';

const WHEN = ['As soon as possible', 'In the next month or two', 'Later, just exploring'];
const field =
  'mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-muted focus:border-ink focus:outline-none';

/** The contact panel. A native <dialog>, so focus, Escape and the page behind it are handled by the browser. */
export const ContactDrawer: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const [needs, setNeeds] = useState<string[]>([]);
  const [when, setWhen] = useState(WHEN[1]);
  const [name, setName] = useState('');
  const [budget, setBudget] = useState('');
  const [brief, setBrief] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const d = ref.current!;
    if (isOpen && !d.open) d.showModal();
    if (!isOpen && d.open) d.close();
  }, [isOpen]);

  const copy = () => {
    navigator.clipboard?.writeText(SITE.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  // There is no server behind this form: it opens the visitor's mail app with everything filled in.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `${needs.join(' + ') || 'Project'} enquiry from ${name}`;
    const body = [
      'Hi Tumul,',
      '',
      brief,
      '',
      `What I need: ${needs.join(', ') || 'Not sure yet'}`,
      `When: ${when}`,
      ...(budget ? [`Budget: ${budget}`] : []),
      '',
      name,
    ].join('\n');
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="contact-title"
      className="drawer m-0 ml-auto h-dvh max-h-none w-full max-w-xl overscroll-contain bg-paper text-ink"
    >
      <div className="flex min-h-full flex-col gap-8 p-6 sm:p-10">
        <div className="flex items-start justify-between gap-6">
          <h2 id="contact-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
            Tell me what you’re making
          </h2>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-lg hover:border-ink">
            ✕
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base">
          <a href={`mailto:${SITE.email}`} className="font-semibold underline decoration-line underline-offset-4 hover:decoration-ink">
            {SITE.email}
          </a>
          <button type="button" onClick={copy} className="text-sm text-muted underline underline-offset-4 hover:text-ink">
            <span aria-live="polite">{copied ? 'Copied' : 'Copy address'}</span>
          </button>
        </div>

        {sent ? (
          <div className="border-t border-line pt-8">
            <p className="text-xl font-semibold">Your email is ready to send.</p>
            <p className="mt-2 max-w-md text-muted">
              Your mail app should have opened with everything filled in. If it didn’t, write to {SITE.email} and I’ll get it either way.
            </p>
            <button type="button" onClick={() => setSent(false)} className="pill mt-6">
              Back to the form
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-7 border-t border-line pt-8">
            <fieldset>
              <legend className="text-sm font-semibold">What do you need?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {SERVICES.map(({ name: s }) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={needs.includes(s)}
                    onClick={() => setNeeds((n) => (n.includes(s) ? n.filter((x) => x !== s) : [...n, s]))}
                    className="pill"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="text-sm font-semibold">
              About the project
              <textarea required rows={4} value={brief} onChange={(e) => setBrief(e.target.value)} placeholder="What it is, who it’s for, and anything you already have" className={`${field} resize-y font-normal`} />
            </label>
            <div className="grid gap-7 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                When
                <select value={when} onChange={(e) => setWhen(e.target.value)} className={`${field} font-normal`}>
                  {WHEN.map((w) => (
                    <option key={w}>{w}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-semibold">
                Budget <span className="font-normal text-muted">(optional)</span>
                <input type="text" value={budget} onChange={(e) => setBudget(e.target.value)} className={`${field} font-normal`} />
              </label>
            </div>
            <label className="text-sm font-semibold">
              Your name
              <input type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={`${field} font-normal`} />
            </label>
            <button type="submit" className="btn w-full sm:w-auto sm:self-start">
              Open in my mail app
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
};
