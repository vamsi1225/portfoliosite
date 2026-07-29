'use client';

import { BadgeCheck, ExternalLink, Globe, Workflow, type LucideIcon } from 'lucide-react';
import type { IconType } from 'react-icons';
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiClaude,
  SiHtml5,
  SiCss3,
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiGraphql,
  SiAwslambda,
  SiAmazonecs,
  SiAmazons3,
  SiAmazoncloudwatch,
  SiVercel,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiTypeorm,
} from 'react-icons/si';
import SectionHeading from './SectionHeading';
import { useReveal } from './useReveal';

const SKILL_GROUPS = [
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python'] },
  { label: 'AI & Agents', items: ['Claude API', 'LangGraph', 'LLM integration', 'Agentic workflows'] },
  { label: 'Frontend', items: ['HTML', 'CSS', 'React', 'Next.js', 'Angular', 'Bootstrap'] },
  { label: 'Backend', items: ['Node.js', 'Express', 'FastAPI', 'GraphQL', 'REST APIs'] },
  { label: 'Cloud & DevOps', items: ['AWS Lambda', 'Step Functions', 'ECS', 'S3', 'CloudWatch', 'Vercel'] },
  { label: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'TypeORM'] },
];

const SKILL_ICONS: Record<string, IconType | LucideIcon> = {
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Python: SiPython,
  'Claude API': SiClaude,
  LangGraph: Workflow,
  'LLM integration': Workflow,
  'Agentic workflows': Workflow,
  HTML: SiHtml5,
  CSS: SiCss3,
  React: SiReact,
  'Next.js': SiNextdotjs,
  Angular: SiAngular,
  Bootstrap: SiBootstrap,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  FastAPI: SiFastapi,
  GraphQL: SiGraphql,
  'REST APIs': Globe,
  'AWS Lambda': SiAwslambda,
  'Step Functions': Workflow,
  ECS: SiAmazonecs,
  S3: SiAmazons3,
  CloudWatch: SiAmazoncloudwatch,
  Vercel: SiVercel,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  TypeORM: SiTypeorm,
};

const CERTIFICATIONS = [
  {
    name: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    credentialUrl: 'https://www.credly.com/badges/9e92fdcd-43a2-43ef-af70-5dc871830471/public_url',
  },
  { name: 'Oracle Cloud Infrastructure AI Foundations Associate', issuer: 'Oracle' },
];

export default function Skills() {
  const { ref, revealClassName } = useReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`mx-auto max-w-5xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 ${revealClassName}`}
    >
      <SectionHeading eyebrow="SKILLS" title="Tools & technologies" />

      <div className="grid gap-4 sm:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div key={group.label} className="rounded-xl border border-borderc bg-surface p-5">
            <h3 className="text-sm font-semibold text-white">{group.label}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => {
                const Icon = SKILL_ICONS[item];
                return (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-surfaceRaised px-2.5 py-1 text-xs text-textmuted"
                  >
                    {Icon && <Icon className="h-3.5 w-3.5 flex-none text-teal" aria-hidden="true" />}
                    {item}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.name}
            className="flex items-start gap-3 rounded-xl border border-borderc bg-surface p-5"
          >
            <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-teal" aria-hidden="true" />
            <div>
              {cert.credentialUrl ? (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-teal hover:underline"
                >
                  {cert.name}
                  <ExternalLink
                    className="h-3.5 w-3.5 flex-none text-textmuted group-hover:text-teal"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <p className="text-sm font-medium text-white">{cert.name}</p>
              )}
              {cert.credentialUrl && (
                <p className="mt-0.5 text-[11px] text-textmuted">Click to view credential</p>
              )}
              <p className="mt-1 text-xs text-textmuted">{cert.issuer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
