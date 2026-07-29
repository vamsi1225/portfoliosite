'use client';

import SectionHeading from './SectionHeading';
import { useReveal } from './useReveal';

type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
};

const EXPERIENCE: Job[] = [
  {
    company: 'Cleveland State Global',
    role: 'Global Resident Lead - Software Engineer',
    period: 'Oct 2024 – Dec 2025',
    location: 'Cleveland, OH',
    bullets: [
      'Designed and delivered an AI-driven housing assignment platform automating student allocation, serving 500+ international students per semester and cutting manual onboarding effort by ~50%.',
      'Built a Claude-powered agent on AWS to handle real-time housing inquiries and issue triage — 60% faster response times, +25% student satisfaction.',
      'Shipped a centralized analytics dashboard for monitoring agent performance and query trends, driving a 30% improvement in proactive issue resolution.',
    ],
  },
  {
    company: 'Absyz Software Consulting',
    role: 'Software Engineer',
    period: 'Sep 2020 – Jun 2023',
    location: 'Hyderabad, India',
    bullets: [
      'Led architecture and delivery of 2 client-facing full-stack apps (Node/Express + React/Angular), cutting time-to-feature by 20% through reusable components.',
      'Owned REST and GraphQL APIs for services supporting 10,000+ monthly active users — 99.5% uptime, zero critical security incidents over 12 months.',
      'Tuned data layers across MySQL, PostgreSQL, and MongoDB with TypeORM, improving average query performance by 40%.',
      'Provided technical leadership across Agile teams of 8–12, sustaining an on-time delivery rate above 90%.',
    ],
  },
];

export default function Experience() {
  const { ref, revealClassName } = useReveal<HTMLElement>();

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
          </li>
        ))}
      </ol>
    </section>
  );
}
