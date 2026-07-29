'use client';

import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

function formatLocalTime(date: Date) {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/New_York',
  });
}

export default function StatusBar() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(formatLocalTime(new Date()));
    const interval = setInterval(() => setTime(formatLocalTime(new Date())), 30_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="sticky top-0 z-50 border-b border-borderc bg-ink/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-textmuted sm:text-base">
          <span className="relative flex h-2.5 w-2.5 flex-none">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal" />
          </span>
          <span className="font-medium text-white">Open to opportunities</span>
          <span className="hidden text-textfaint sm:inline">&middot;</span>
          <span className="relative flex h-2.5 w-2.5 flex-none">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal" />
          </span>
          <span className="font-medium text-white">Open to relocation</span>
          <span className="hidden text-textfaint sm:inline">&middot;</span>
          <span className="hidden text-white/80 sm:inline">Cleveland, OH</span>
          <span className="hidden text-textfaint md:inline">&middot;</span>
        </div>

        <nav className="hidden items-center gap-6 text-sm text-textmuted sm:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
