import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRegions = os
  .route({
    method: 'GET',
    path: '/regions',
    tags: ['tmdb'],
    summary: 'Regions supported by TMDB',
    description: 'Returns a list of regions in a JSON object.',
    successDescription: 'Results',
  })
  .output(
    v.array(
      v.partial(
        v.object({
          iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
          english_name: v.pipe(v.string(), v.metadata({ examples: ['United States of America'] })),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
