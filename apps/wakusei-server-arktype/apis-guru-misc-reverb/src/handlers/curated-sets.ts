import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCuratedSetsSlug = os
  .route({ method: 'GET', path: '/curated_sets/{slug}', tags: ['curated_sets'] })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
