import type { Config } from 'src/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { unstable_cache } from 'next/cache'
import { isMissingDBTableError } from './isMissingDBTableError'

type Global = keyof Config['globals']

const FALLBACK_GLOBALS: Record<Global, Config['globals'][Global]> = {
  footer: {
    id: 0,
    navItems: [],
  },
  header: {
    id: 0,
    navItems: [],
  },
}

async function getGlobal(slug: Global, depth = 0) {
  const payload = await getPayload({ config: configPromise })

  try {
    return await payload.findGlobal({
      slug,
      depth,
    })
  } catch (error) {
    if (isMissingDBTableError(error)) {
      return FALLBACK_GLOBALS[slug]
    }

    throw error
  }
}

/**
 * Returns a unstable_cache function mapped with the cache tag for the slug
 */
export const getCachedGlobal = (slug: Global, depth = 0) =>
  unstable_cache(async () => getGlobal(slug, depth), [slug], {
    tags: [`global_${slug}`],
  })
