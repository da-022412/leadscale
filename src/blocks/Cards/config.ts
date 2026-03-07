import type { Block } from 'payload'

export const Cards: Block = {
  slug: 'cards',
  interfaceName: 'CardsBlock',
  fields: [
    {
      name: 'headline',
      type: 'text',
      required: true,
    },
    {
      name: 'subtext',
      type: 'textarea',
      required: false,
    },
    {
      name: 'ctaLabel',
      type: 'text',
      required: false,
    },
    {
      name: 'ctaHref',
      type: 'text',
      required: false,
    },
    {
      name: 'cards',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 6,
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'body',
          type: 'richText',
          required: true,
        },
      ],
    },
  ],
  labels: {
    singular: 'Cards',
    plural: 'Cards',
  },
}
