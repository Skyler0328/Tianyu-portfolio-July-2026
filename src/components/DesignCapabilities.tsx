import Link from 'next/link';
import {
  IconChartHistogram,
  IconRoute,
  IconSitemap,
  IconUserSearch,
  IconUsersGroup,
  type Icon,
} from '@tabler/icons-react';

type ProjectLink = { label: string; href: string };

type Capability = {
  number: string;
  title: string;
  description: string;
  icon: Icon;
  projects: ProjectLink[];
};

const COPILOT: ProjectLink = { label: 'Copilot', href: '/work/github-copilot' };
const RAYMICS: ProjectLink = { label: 'Raymics', href: '/work/raymics-cloud' };
const ROU_WATER: ProjectLink = { label: 'ROU Water', href: '/work/rou-water' };

const capabilities: Capability[] = [
  {
    number: '01',
    title: 'System Thinking',
    description:
      'Structuring complex product ecosystems, information architecture, and interconnected user experiences.',
    icon: IconSitemap,
    projects: [COPILOT, RAYMICS],
  },
  {
    number: '02',
    title: 'Complex Workflow Design',
    description:
      'Translating multi-step tasks and complex interactions into clear, intuitive, and recoverable workflows.',
    icon: IconRoute,
    projects: [COPILOT, RAYMICS],
  },
  {
    number: '03',
    title: 'Data-driven UX',
    description:
      'Transforming complex information and data into clear, actionable user experiences.',
    icon: IconChartHistogram,
    projects: [RAYMICS, COPILOT],
  },
  {
    number: '04',
    title: 'Research & Product Thinking',
    description:
      'Combining user research, behavioral insights, and business goals to guide meaningful product decisions.',
    icon: IconUserSearch,
    projects: [RAYMICS, ROU_WATER],
  },
  {
    number: '05',
    title: 'Product Delivery & Collaboration',
    description:
      'Collaborating across product and engineering teams to bring design solutions from exploration to implementation.',
    icon: IconUsersGroup,
    projects: [COPILOT, RAYMICS],
  },
];

function CapabilityRow({ capability }: { capability: Capability }) {
  const Icon = capability.icon;

  return (
    <li className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 border-t border-[#E8E8E8] py-5 first:border-t-0 first:pt-0 md:grid-cols-[2rem_minmax(0,1fr)_auto] md:gap-x-6 md:py-6">
      <span className="pt-1 font-mono text-xs font-medium tracking-[0.12em] text-[#888]">
        {capability.number}
      </span>
      <div className="min-w-0">
        <h3 className="flex items-center gap-2 text-lg font-semibold tracking-[-0.02em] text-[#111]">
          <Icon className="h-[18px] w-[18px] shrink-0 text-[#0D7C6F]" stroke={1.7} aria-hidden />
          {capability.title}
        </h3>
        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#555] md:text-[15px]">
          {capability.description}
        </p>
      </div>
      <p className="col-start-2 mt-3 flex flex-wrap items-center gap-x-1.5 text-sm font-medium text-[#0D7C6F] md:col-start-3 md:mt-1 md:justify-end md:whitespace-nowrap">
        {capability.projects.map((project, index) => (
          <span key={project.label} className="inline-flex items-center gap-x-1.5">
            {index > 0 ? (
              <span className="text-[#888]" aria-hidden>
                ·
              </span>
            ) : null}
            <Link
              href={project.href}
              className="transition-colors hover:text-[#0A5F55] hover:underline"
            >
              {project.label}
            </Link>
          </span>
        ))}
      </p>
    </li>
  );
}

export function DesignCapabilities() {
  return (
    <div className="mx-auto grid w-full max-w-[1180px] gap-10 px-4 sm:px-6 md:px-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-16 lg:px-10">
      <div>
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#111] md:text-3xl">
          Design Capabilities
        </h2>
        <p className="mt-3 text-base font-medium tracking-[-0.01em] text-[#111] md:text-lg">
          How I approach complex products.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#555] md:text-base">
          Across enterprise software, AI tools, and professional SaaS, I turn
          complex systems and user needs into clear, intuitive experiences.
        </p>
      </div>
      <ol>
        {capabilities.map((capability) => (
          <CapabilityRow key={capability.number} capability={capability} />
        ))}
      </ol>
    </div>
  );
}
