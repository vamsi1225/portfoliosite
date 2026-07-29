'use client';

import { useEffect, useState } from 'react';
import { useReveal } from './useReveal';

const ROLES = ['Full-stack developer', 'AI agent engineer', 'GenAI Engineer'];

const METRICS = [
  'AI agent serving 500+ students each semester',
  'Cut support response times 60% with automation',
  'APIs powering 10,000+ monthly active users',
  '	99.5% uptime, zero critical incidents',
];

export default function Hero() {
  const { ref, revealClassName } = useReveal<HTMLElement>();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={ref}
      className={`mx-auto max-w-5xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pt-28 ${revealClassName}`}
    >
      <p className="font-mono text-xs tracking-[0.2em] text-amber sm:text-sm">
        SAI VAMSI MORISETTI
      </p>

      <h1 className="mt-5 max-w-3xl text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl lg:text-5xl">
        Building Full-stack AI-powered systems people can actually rely on in production.
      </h1>

      <div
        className="mt-6 flex items-center gap-1 font-mono text-base text-textmuted sm:text-lg"
        aria-live="polite"
      >
        <span>{ROLES[roleIndex]}</span>
        <span
          className="inline-block h-[1.1em] w-[2px] bg-amber animate-[blink_1s_step-end_infinite] motion-reduce:animate-none"
          aria-hidden="true"
        />
      </div>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-textmuted sm:text-lg">
        I build and ship full-stack products and AI agents end-to-end, from data layer to
        production deployment, with a focus on reliability, measurable outcomes, and
        systems that hold up under real usage.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {METRICS.map((metric) => (
          <span
            key={metric}
            className="rounded-full border border-borderc bg-surface px-3 py-1.5 text-xs text-textmuted sm:text-sm text-white"
          >
            {metric}
          </span>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href="/resume.pdf"
          download
          className="rounded-lg bg-amber px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-amber/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          Download resume
        </a>
        <a
          href="#work"
          className="rounded-lg border border-borderc px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-textfaint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          View work
        </a>
        <a
          href="#contact"
          className="rounded-lg px-5 py-2.5 text-sm font-medium text-textmuted transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}
