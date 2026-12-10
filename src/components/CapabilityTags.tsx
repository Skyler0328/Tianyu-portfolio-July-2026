export const PROJECT_CAPABILITIES = {
  'github-copilot': [
    'System Thinking',
    'Workflow Design',
    'Failure Recovery',
    'Product Delivery',
  ],
  'raymics-cloud': [
    'User Research',
    'Data-driven UX',
    'Product Thinking',
    'Design Systems',
  ],
  'raymics-enterprise': [
    'System Thinking',
    'Complex Workflows',
    'Enterprise UX',
    'Cross-product Design',
  ],
  'rou-water': ['Complex Workflow Design', 'Product Thinking & Research'],
  'daily-more': ['Visual Design'],
} satisfies Record<string, string[]>;

const TAG_TEAL = 'bg-[#E3F4F1] text-[#0D7C6F]';
const TAG_BLUE = 'bg-[#E6EEFB] text-[#2F5BB7]';
const TAG_VIOLET = 'bg-[#EEE8FA] text-[#6B46C1]';
const TAG_AMBER = 'bg-[#FBF0DC] text-[#93600F]';
const TAG_ROSE = 'bg-[#FBE7EA] text-[#B4364F]';
const TAG_GREEN = 'bg-[#E7F3E4] text-[#3E7B2F]';

const CAPABILITY_TAG_COLORS: Record<string, string> = {
  'System Thinking': TAG_TEAL,
  'Workflow Design': TAG_BLUE,
  'Complex Workflows': TAG_BLUE,
  'Complex Workflow Design': TAG_BLUE,
  'Failure Recovery': TAG_ROSE,
  'Product Delivery': TAG_AMBER,
  'User Research': TAG_VIOLET,
  'Data-driven UX': TAG_GREEN,
  'Product Thinking': TAG_ROSE,
  'Product Thinking & Research': TAG_ROSE,
  'Design Systems': TAG_AMBER,
  'Enterprise UX': TAG_VIOLET,
  'Cross-product Design': TAG_GREEN,
  'Visual Design': TAG_VIOLET,
};

const TAG_FALLBACKS = [TAG_TEAL, TAG_BLUE, TAG_VIOLET, TAG_AMBER, TAG_ROSE, TAG_GREEN];

export function CapabilityTags({
  capabilities,
  size = 'md',
  className = '',
}: {
  capabilities: string[];
  size?: 'sm' | 'md';
  className?: string;
}) {
  const sizing =
    size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1 text-xs md:text-sm';

  return (
    <div className={`flex min-w-0 flex-wrap gap-2 ${className}`}>
      {capabilities.map((capability, index) => (
        <span
          key={capability}
          className={`inline-flex items-center rounded-full font-medium tracking-[-0.005em] ${sizing} ${
            CAPABILITY_TAG_COLORS[capability] ??
            TAG_FALLBACKS[index % TAG_FALLBACKS.length]
          }`}
        >
          {capability}
        </span>
      ))}
    </div>
  );
}
