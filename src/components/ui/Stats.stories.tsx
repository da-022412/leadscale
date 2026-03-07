import type { Meta, StoryObj } from '@storybook/nextjs'

import { Stats, type StatsProps } from '@/blocks/Stats'
import type { Media } from '@/payload-types'

const createMockMedia = (id: number, url: string, alt: string, width: number, height: number): Media => ({
  id,
  alt,
  createdAt: '2026-03-01T00:00:00.000Z',
  height,
  updatedAt: '2026-03-01T00:00:00.000Z',
  url,
  width,
})

const baseStats: NonNullable<StatsProps['stats']> = [
  {
    id: 'stat-1',
    value: '5K+',
    label: 'Signed Retainers Generated',
  },
  {
    id: 'stat-2',
    value: '72 Hours',
    label: 'Average time to first lead',
  },
  {
    id: 'stat-3',
    value: '62%',
    label: 'Client retention Rate',
  },
  {
    id: 'stat-4',
    value: '40+',
    label: 'Law Firms Scaled',
  },
]

const baseArgs: StatsProps = {
  backgroundImage: createMockMedia(
    300,
    '/storybook/homepage-hero-bg.svg',
    'Law office team discussing growth metrics',
    1920,
    1080,
  ),
  headline: 'Innovative Systems. Proven Results.',
  subtext:
    'Trusted by fast-growing law firms across the country, LeadScale delivers signed clients—not just leads.',
  stats: baseStats,
}

const meta = {
  title: 'Components/Stats',
  component: Stats,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Resize the Storybook canvas to review the mobile stacked layout.',
      },
    },
    layout: 'fullscreen',
  },
  args: baseArgs,
} satisfies Meta<typeof Stats>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const NoImage: Story = {
  args: {
    backgroundImage: null,
  },
}

export const TwoStats: Story = {
  args: {
    stats: baseStats.slice(0, 2),
  },
}

export const SixStats: Story = {
  args: {
    stats: [
      ...baseStats,
      {
        id: 'stat-5',
        value: '98%',
        label: 'Onboarding Completion',
      },
      {
        id: 'stat-6',
        value: '$2.7M',
        label: 'Attributed Signed Value',
      },
    ],
  },
}
