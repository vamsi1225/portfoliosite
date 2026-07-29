'use client';

import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useReveal } from './useReveal';

type Project = {
  name: string;
  subtitle: string;
  status: 'shipped' | 'building';
  description: string;
  tags: string[];
  stack: string;
  link?: string;
};

const PROJECTS: Project[] = [
 {
  name: 'PortfolioAI',
  subtitle: 'Personal project · tool-using AI agent',
  status: 'building',
  description:
    'A multi-step, tool-calling agent built on LangGraph: it pulls real repos via the GitHub API, reasons over the work with Claude to rank and select projects, generates structured bio and site copy, then deploys a live portfolio to Vercel, end to end, no human in the loop.',
  tags: ['Agent orchestration (LangGraph)', 'Tool-calling + structured output', 'Real-time SSE streaming'],
  stack: 'LangGraph · Claude API · FastAPI · Next.js · PostgreSQL · Vercel',
  link: 'https://github.com/vamsi1225/portfolioai',
},
  {
  name: 'DwellIQ',
  subtitle: 'Cleveland State Global · agentic housing ops platform',
  status: 'shipped',
  description:
    'Agentic support system on the Claude API that automates student housing assignment via preference-matching and eligibility rules, resolves real-time inquiries end to end, and logs every decision for full audit traceability.',
  tags: ['500+ students/semester', '60% faster resolution', '99%+ uptime'],
  stack: 'Claude API · Node.js · GraphQL · PostgreSQL · React · AWS',
},
{
  name: 'MedSync',
  subtitle: 'Cortica Care · event-driven EMR scheduling',
  status: 'shipped',
  description:
    'Event-driven scheduling platform integrated with Electronic Medical Records — serverless workflows on AWS Lambda and Step Functions with built-in retries and failure recovery, backed by full CloudWatch observability in production.',
  tags: ['99.8% completion rate', '45% less latency', '80% faster search'],
  stack: 'GraphQL · Apollo Client · React · Node.js · AWS Lambda · Step Functions · AWS RDS · CloudWatch',
},
{
  name: 'HiveFeed',
  subtitle: 'Absyz · full-stack internal platform',
  status: 'shipped',
  description:
    'Company-wide employee hub with REST APIs and relational data models for posts, comments, reactions, and event feeds — architected and led end to end with a 4-person Agile team.',
  tags: ['+35% cross-team interaction', '+40% engagement'],
  stack: 'Node.js · Express.js · REST APIs · MySQL · React · Bootstrap',
}
];

function StatusPill({ status }: { status: Project['status'] }) {
  const isShipped = status === 'shipped';
  const dotColor = isShipped ? 'bg-teal' : 'bg-amber';
  return (
    <span
      className={`inline-flex flex-none items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium capitalize ${
        isShipped ? 'border-teal/30 bg-teal/10 text-teal' : 'border-amber/30 bg-amber/10 text-amber'
      }`}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 motion-reduce:animate-none ${dotColor}`}
        />
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${dotColor}`} />
      </span>
      {status}
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-borderc bg-surface p-6 transition-colors group-hover:border-textfaint">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{project.name}</h3>
          <p className="mt-1 text-sm text-textmuted">{project.subtitle}</p>
        </div>
        <StatusPill status={project.status} />
      </div>

      <p className="mt-4 text-sm leading-relaxed text-textmuted">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-surfaceRaised px-2.5 py-1 text-xs text-textmuted"
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="mt-5 font-mono text-xs text-textfaint">{project.stack}</p>

      {project.link && (
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-white">
          View project
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      )}
    </div>
  );
}

export default function Work() {
  const { ref, revealClassName } = useReveal<HTMLElement>();

  return (
    <section
      id="work"
      ref={ref}
      className={`mx-auto max-w-5xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 ${revealClassName}`}
    >
      <SectionHeading eyebrow="WORK" title="Selected work" />

      <div className="grid gap-5 sm:grid-cols-2">
        {PROJECTS.map((project) =>
          project.link ? (
            <a
              key={project.name}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <ProjectCard project={project} />
            </a>
          ) : (
            <div key={project.name} className="group">
              <ProjectCard project={project} />
            </div>
          )
        )}
      </div>
    </section>
  );
}
