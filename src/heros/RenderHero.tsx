import React from 'react'

import type { Page } from '@/payload-types'

import { HomepageHero } from '@/heros/HomepageHero'

export const RenderHero: React.FC<Page['hero']> = (props) => {
  const { type } = props || {}

  if (type !== 'homepageHero') return null

  return <HomepageHero />
}
