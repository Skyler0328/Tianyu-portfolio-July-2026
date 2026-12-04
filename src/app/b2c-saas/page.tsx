'use client';

import HomePageView, {
  type FeaturedCase,
  type ProjectCard,
} from '@/components/HomePageView';

const featuredCase: FeaturedCase = {
  id: 'raymics-cloud',
  company: 'Xeniro Medical SaaS',
  role: 'Product Designer',
  period: '2023–2024',
  headline: 'Designing medical AI workflows for clinicians',
  description:
    'A radiomics platform for doctors and researchers — redesigned around activation, conversion, and clearer workflows for complex medical AI tasks.',
  href: '/work/raymics-cloud',
  hero: {
    src: '/work/raymics-cloud-hero.png',
    alt: 'Xeniro Medical SaaS case study hero',
    width: 3840,
    height: 2160,
  },
};

const projectCards: ProjectCard[] = [
  {
    id: 'rou-water',
    title: 'WeChat Mini Program',
    category: 'Consumer · Custom bottled water',
    year: '2021–2023',
    description:
      'Market-driven UX for custom bottled water — lower MOQ, DIY labels, and referral growth.',
    href: '/work/rou-water',
    image: '/work/rou-water-cover.jpg?v=2',
    videoUrl: 'https://vimeo.com/805996585',
  },
  {
    id: 'github-copilot',
    title: 'GitHub Copilot for IDEs',
    category: 'Microsoft · AI Products',
    year: '2025–2026',
    description:
      'Designed GitHub Copilot across Eclipse and IntelliJ, improving how developers collaborate with AI through intuitive interaction patterns, transparent feedback, and resilient workflows.',
    href: '/work/github-copilot',
    image: '/work/copilot-home-hero.png?v=3',
  },
  {
    id: 'raymics-enterprise',
    title: 'Raymics On-Prem & Federated Learning',
    category: 'Enterprise · On-Prem · Federated',
    year: '2024',
    description:
      'Extending the SaaS design system to hospital deployment and multi-institution AI.',
    href: '/work/raymics-enterprise',
    image: '/work/raymics-enterprise-cover.png?v=2',
  },
  {
    id: 'daily-more',
    title: 'Daily More Brand IP & VI',
    category: 'Brand · Identity · Florida',
    year: '2022',
    description:
      'Vintage cartoon logo and visual system for a Thai street food & milk tea restaurant.',
    href: '/work/daily-more',
    image: '/work/daily-more-cover.png',
  },
];

export default function B2CSaaSHomePage() {
  return (
    <HomePageView featuredCase={featuredCase} projectCards={projectCards} />
  );
}
