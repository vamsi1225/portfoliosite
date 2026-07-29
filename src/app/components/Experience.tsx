'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import { useReveal } from './useReveal';

type Recommendation = {
  name: string;
  title: string;
  image: string;
  width: number;
  height: number;
};

type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  recommendations?: Recommendation[];
};

const EXPERIENCE: Job[] = [
  {
    company: 'Cleveland State Global',
    role: 'Global Resident Lead - Software Engineer',
    period: 'Oct 2024 – Dec 2025',
    location: 'Cleveland, OH',
    bullets: [
      'Designed and delivered an AI-driven housing assignment platform automating student allocation, serving 500+ international students per semester and cutting manual onboarding effort by 50%.',
      'Built a Claude-powered agent on AWS to handle real-time housing inquiries, 60% faster response times, +25% student satisfaction.',
      'Shipped a centralized analytics dashboard for monitoring agent performance and query trends, driving a 30% improvement in proactive issue resolution.',
    ],
    recommendations: [
      { name: 'Thomas Kelley', title: 'Managed Vamsi directly', image: '/recommendations/DwellIQ.png', width: 1560, height: 552 },
      { name: 'Eve Dauer Wong', title: 'Managed Vamsi directly', image: '/recommendations/DwellIQ-1.png', width: 1560, height: 752 },
    ],
  },
  {
    company: 'Absyz Software Consulting',
    role: 'Software Engineer',
    period: 'Sep 2020 – Jun 2023',
    location: 'Hyderabad, India',
    bullets: [
      'Led architecture and delivery of 2 client-facing full-stack apps (Node/Express + React/Angular), cutting time-to-feature by 20% through reusable components.',
      'Owned REST and GraphQL APIs for services supporting 10,000+ monthly active users, 99.5% uptime, zero critical security incidents over 12 months.',
      'Tuned data layers across MySQL, PostgreSQL, and MongoDB with TypeORM, improving average query performance by 40%.',
      'Provided technical leadership across Agile teams of 8–12, sustaining an on-time delivery rate above 90%.',
    ],
    recommendations: [
      { name: 'Ambuj Shrivastava', title: 'Managed Vamsi directly', image: '/recommendations/MedSync.png', width: 1560, height: 1034 },
    ],
  },
];

export default function Experience() {
  const { ref, revealClassName } = useReveal<HTMLElement>();
  const [activeRecommendation, setActiveRecommendation] = useState<Recommendation | null>(null);

  useEffect(() => {
    if (!activeRecommendation) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveRecommendation(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeRecommendation]);

  return (
    <section
      id="experience"
      ref={ref}
      className={`mx-auto max-w-5xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 ${revealClassName}`}
    >
      <SectionHeading eyebrow="EXPERIENCE" title="Where I've worked" />

      <ol className="relative border-l border-borderc pl-8 sm:pl-10">
        {EXPERIENCE.map((job) => (
          <li key={job.company} className="relative mb-12 last:mb-0">
            <span className="absolute -left-10 top-1.5 h-4 w-4 rounded-full border-2 border-amber bg-ink sm:-left-12" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold text-white sm:text-xl">
                {job.role} &middot; {job.company}
              </h3>
              <span className="font-mono text-xs text-textfaint sm:text-sm">{job.period}</span>
            </div>
            <p className="mt-1 text-sm text-textmuted">{job.location}</p>
            <ul className="mt-4 space-y-2.5">
              {job.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-textmuted sm:text-base">
                  <span className="mt-2 h-1 w-1 flex-none rounded-full bg-textfaint" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {job.recommendations && job.recommendations.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {job.recommendations.map((rec) => (
                  <button
                    key={rec.name}
                    type="button"
                    onClick={() => setActiveRecommendation(rec)}
                    className="rounded-full border border-borderc bg-surface px-3.5 py-1.5 text-xs font-medium text-amber transition-colors hover:border-amber/60 hover:bg-surfaceRaised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:text-sm"
                  >
                    View recommendation — {rec.name}
                  </button>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>

      <AnimatePresence>
        {activeRecommendation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveRecommendation(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18 }}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-auto rounded-2xl border border-borderc bg-white shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label={`Recommendation from ${activeRecommendation.name}`}
            >
              <button
                type="button"
                onClick={() => setActiveRecommendation(null)}
                className="absolute right-3 top-3 z-10 rounded-full bg-ink/70 p-1.5 text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
                aria-label="Close"
              >
                <FiX className="h-5 w-5" />
              </button>
              <Image
                src={activeRecommendation.image}
                alt={`LinkedIn recommendation from ${activeRecommendation.name}`}
                width={activeRecommendation.width}
                height={activeRecommendation.height}
                className="h-auto w-full"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
