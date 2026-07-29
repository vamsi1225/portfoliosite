'use client';

import { useEffect, useState } from 'react';
import { useReveal } from './useReveal';

const FALLBACK_YEAR = 2026;

export default function Contact() {
  const { ref, revealClassName } = useReveal<HTMLElement>();
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <section
      id="contact"
      ref={ref}
      className={`mx-auto max-w-5xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 ${revealClassName}`}
    >
      <h2 className="max-w-2xl text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl lg:text-4xl">
        Open to full-stack, AI engineer, and software engineer roles.
      </h2>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-textmuted sm:text-lg">
        Especially at companies where AI is core to the product. Based in
        Cleveland, OH, happy to talk remote or relocation.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <p
          className="rounded-lg bg-amber px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-amber/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          msvamsikvinay@gmail.com
        </p>
        <a
          href="https://www.linkedin.com/in/saivamsimorisetti"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-borderc px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-textfaint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/vamsi1225"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-borderc px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-textfaint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          GitHub
        </a>
      </div>

      <div className="mt-16 flex flex-col gap-2 border-t border-borderc pt-8 text-xs text-textfaint sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {year ?? FALLBACK_YEAR} Sai Vamsi Morisetti. Built with Next.js.</p>
      </div>
    </section>
  );
}
