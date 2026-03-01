import type { Meta, StoryObj } from '@storybook/nextjs'
import type { Media } from '@/payload-types'

import { HomepageHero, type HomepageHeroProps } from '@/heros/HomepageHero'

const createMockMedia = (id: number, url: string, alt: string, width: number, height: number): Media => ({
  id,
  alt,
  createdAt: '2026-03-01T00:00:00.000Z',
  height,
  updatedAt: '2026-03-01T00:00:00.000Z',
  url,
  width,
})

const logoMedia = [
  createMockMedia(1, '/storybook/logos/logo-1.svg', 'Apex Legal', 280, 80),
  createMockMedia(2, '/storybook/logos/logo-2.svg', 'Klein Injury', 280, 80),
  createMockMedia(3, '/storybook/logos/logo-3.svg', 'Verdict Group', 280, 80),
  createMockMedia(4, '/storybook/logos/logo-4.svg', 'Mason Trial', 280, 80),
  createMockMedia(5, '/storybook/logos/logo-5.svg', 'Summit Law', 280, 80),
]

const baseArgs: HomepageHeroProps = {
  backgroundImage: createMockMedia(
    100,
    '/storybook/homepage-hero-bg.svg',
    'LeadScale team collaborating',
    1920,
    1080,
  ),
  body: 'We build complete lead systems that deliver exclusive, ready-to-sign tort and injury leads-so you can scale fast without wasting money on broken funnels or overpriced agencies.',
  ctaHref: '/contact',
  ctaLabel: 'Book my Free Strategy Call',
  eyebrow: 'LAW FIRMS',
  headline: 'Do You Want More Signed Clients?',
  logos: logoMedia.map((image, index) => ({
    alt: image.alt,
    id: `logo-item-${index + 1}`,
    image,
  })),
}

const meta = {
  title: 'Components/UI/HomepageHero',
  component: HomepageHero,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Uses local placeholder artwork in Storybook. Production content is expected to use photography and logos managed in Payload Media.',
      },
    },
    layout: 'fullscreen',
  },
  args: baseArgs,
} satisfies Meta<typeof HomepageHero>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Mobile: Story = {
  parameters: {
    layout: 'fullscreen',
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
}

export const LongHeadline: Story = {
  args: {
    headline:
      'Need a Predictable, Exclusive Pipeline of High-Intent Clients Without Paying Bloated Agency Retainers?',
  },
}

export const MinimalLogos: Story = {
  args: {
    logos: baseArgs.logos?.slice(0, 2),
  },
}
