import type { Meta, StoryObj } from '@storybook/nextjs'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

import { Cards, type CardsProps } from '@/blocks/Cards'

type TextSegment = {
  bold?: boolean
  text: string
}

const createRichText = (segments: TextSegment[]): DefaultTypedEditorState => {
  return {
    root: {
      children: [
        {
          children: segments.map((segment) => ({
            detail: 0,
            format: segment.bold ? 1 : 0,
            mode: 'normal',
            style: '',
            text: segment.text,
            type: 'text',
            version: 1,
          })),
          direction: 'ltr',
          format: '',
          indent: 0,
          type: 'paragraph',
          version: 1,
        },
      ],
      direction: 'ltr',
      format: '',
      indent: 0,
      type: 'root',
      version: 1,
    },
  } as unknown as DefaultTypedEditorState
}

const baseCards: NonNullable<CardsProps['cards']> = [
  {
    id: 'card-1',
    title: 'Predictable Lead Volume',
    body: createRichText([
      { text: 'Build a reliable pipeline with ' },
      { bold: true, text: 'exclusive cases' },
      { text: ' delivered every month.' },
    ]),
  },
  {
    id: 'card-2',
    title: 'Higher Signed Case Rate',
    body: createRichText([
      { text: 'Convert faster with prospects already qualified through our ' },
      { bold: true, text: 'intent-first intake flow' },
      { text: '.' },
    ]),
  },
  {
    id: 'card-3',
    title: 'Scalable Economics',
    body: createRichText([
      { text: 'Replace fragmented spend with one system built for ' },
      { bold: true, text: 'profitable growth' },
      { text: '.' },
    ]),
  },
]

const baseArgs: CardsProps = {
  headline: 'Your Growth Engine, Built for Scale',
  subtext:
    'We design acquisition systems that align media, intake, and conversion so your team can sign more high-intent clients.',
  ctaLabel: 'Book My Free Strategy Call',
  ctaHref: '/contact',
  cards: baseCards,
}

const meta = {
  title: 'Components/Cards',
  component: Cards,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  args: baseArgs,
} satisfies Meta<typeof Cards>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const NoSubtext: Story = {
  args: {
    subtext: '',
  },
}

export const NoCTA: Story = {
  args: {
    ctaHref: '',
    ctaLabel: '',
  },
}

export const Mobile: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile2',
    },
  },
}

export const SixCards: Story = {
  args: {
    cards: [
      ...baseCards,
      {
        id: 'card-4',
        title: 'No Agency Guesswork',
        body: createRichText([{ text: 'Clear reporting tied directly to signed outcomes.' }]),
      },
      {
        id: 'card-5',
        title: 'Fast Launch',
        body: createRichText([{ text: 'Go live with a tested funnel in weeks, not quarters.' }]),
      },
      {
        id: 'card-6',
        title: 'Compounding Performance',
        body: createRichText([{ text: 'Iterate weekly with a system designed to learn and scale.' }]),
      },
    ],
  },
}

export const LongContent: Story = {
  args: {
    cards: [
      {
        id: 'long-card-1',
        title: 'Built for Firms That Need Predictability and Operational Clarity',
        body: createRichText([
          {
            text: 'Our system combines paid media, intake routing, and conversion workflows so each stage feeds the next without manual handoffs, lost attribution, or inconsistent follow-up.',
          },
        ]),
      },
      {
        id: 'long-card-2',
        title: 'Every Touchpoint Is Designed to Increase Conversion Confidence',
        body: createRichText([
          { text: 'From ad click to signed retainer, we align messaging and process with your firm’s economics so you can ' },
          { bold: true, text: 'scale budget with fewer surprises' },
          { text: ' and more controllable outcomes.' },
        ]),
      },
      {
        id: 'long-card-3',
        title: 'Performance Visibility Without Dashboard Noise',
        body: createRichText([
          {
            text: 'You get concise reporting on lead quality, intake speed, and signed outcomes, with recommendations your team can execute immediately.',
          },
        ]),
      },
    ],
  },
}
