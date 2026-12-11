'use client';

import HomePageView, {
  type FeaturedCase,
  type ProjectCard,
} from '@/components/HomePageView';
import { PROJECT_CAPABILITIES } from '@/components/CapabilityTags';

const featuredCase: FeaturedCase = {
  id: 'github-copilot',
  company: 'Microsoft',
  role: 'Product Designer, GitHub Copilot for IDEs',
  period: 'May 2025 → July 31, 2026',
  headline: 'Designing AI experiences for developers',
  description:
    'Designed GitHub Copilot across Eclipse and IntelliJ, improving how developers collaborate with AI through intuitive interaction patterns, transparent feedback, and resilient workflows.',
  href: '/work/github-copilot',
  capabilities: PROJECT_CAPABILITIES['github-copilot'],
  hero: {
    src: '/work/copilot-home-hero.png?v=3',
    alt: 'GitHub Copilot for IDEs case study hero',
    width: 3210,
    height: 1434,
  },
};

const projectCards: ProjectCard[] = [
  {
    id: 'raymics-cloud',
    title: 'Raymics Cloud',
    category: 'B2B SaaS · Medical AI',
    year: '2023–2024',
    description:
      'Research-led redesign for activation and conversion in a radiomics SaaS.',
    href: '/work/raymics-cloud',
    capabilities: PROJECT_CAPABILITIES['raymics-cloud'],
    image: '/work/raymics-cloud-cover.png',
  },
  {
    id: 'raymics-enterprise',
    title: 'Raymics On-Prem & Federated Learning',
    category: 'Enterprise · On-Prem · Federated',
    year: '2024',
    description:
      'Extending the SaaS design system to hospital deployment and multi-institution AI.',
    href: '/work/raymics-enterprise',
    capabilities: PROJECT_CAPABILITIES['raymics-enterprise'],
    image: '/work/raymics-enterprise-cover.png?v=2',
  },
  {
    id: 'rou-water',
    title: 'ROU Water Customize Mini Program',
    category: 'Consumer · WeChat Mini Program',
    year: '2021–2023',
    description:
      'Market-driven UX for custom bottled water — lower MOQ, DIY labels, and referral growth.',
    href: '/work/rou-water',
    capabilities: PROJECT_CAPABILITIES['rou-water'],
    image: '/work/rou-water-cover.jpg?v=2',
    videoUrl: 'https://vimeo.com/805996585',
  },
  {
    id: 'daily-more',
    title: 'Daily More Brand IP & VI',
    category: 'Brand · Identity · Florida',
    year: '2022',
    description:
      'Vintage cartoon logo and visual system for a Thai street food & milk tea restaurant.',
    href: '/work/daily-more',
    capabilities: PROJECT_CAPABILITIES['daily-more'],
    image: '/work/daily-more-cover.png',
  },
  {
    id: 'selected-3d-works',
    title: 'Selected 3D Works',
    category: 'Landscape · 3D',
    year: '',
    description:
      '3D models for urban design, landscape sculpture, and furniture.',
    href: '/work/selected-3d-works',
    image: '/work/landscape-cover.jpg',
  },
];

const intro = [
  "I'm a Product Designer with 4+ years of experience designing complex digital products across enterprise software, AI-powered tools, and professional SaaS.",
  'I focus on turning complex systems, technical requirements, and user needs into clear workflows and intuitive experiences — from early problem exploration to product delivery.',
  'My broader background in spatial and visual design also informs how I approach structure, usability, and visual communication.',
];

export default function HomePage() {
  return (
    <HomePageView
      featuredCase={featuredCase}
      projectCards={projectCards}
      intro={intro}
      showCapabilities
      workSectionTitle="Selected Works"
    />
  );
}
