import { os } from '@orpc/server'
import * as z from 'zod'

export const getCuratedSetsSlug = os
  .route({ method: 'GET', path: '/curated_sets/{slug}', tags: ['curated_sets'] })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
