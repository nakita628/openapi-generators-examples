import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCuratedSetsSlug = os
  .route({ method: 'GET', path: '/curated_sets/{slug}', tags: ['curated_sets'] })
  .input(v.object({ slug: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
