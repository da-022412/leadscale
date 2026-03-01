import type { Block } from 'payload'

export const HomepageHero: Block = {
  slug: 'homepage-hero',
  interfaceName: 'HomepageHeroBlock',
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      required: false,
    },
    {
      name: 'headline',
      type: 'text',
      required: true,
    },
    {
      name: 'body',
      type: 'textarea',
      required: true,
    },
    {
      name: 'ctaLabel',
      type: 'text',
      required: true,
    },
    {
      name: 'ctaHref',
      type: 'text',
      required: true,
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'logos',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 8,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'alt',
          type: 'text',
          required: false,
        },
      ],
    },
  ],
  labels: {
    singular: 'Homepage Hero',
    plural: 'Homepage Heroes',
  },
}
