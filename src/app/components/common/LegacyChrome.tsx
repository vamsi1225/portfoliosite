'use client';

import { usePathname } from 'next/navigation';
import Header from './Header';
import Contact from '../blocks/Contact';

export default function LegacyChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === '/') {
    return <>{children}</>;
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-grow container mx-auto max-w-6xl px-4">{children}</div>
      <Contact />
    </main>
  );
}
