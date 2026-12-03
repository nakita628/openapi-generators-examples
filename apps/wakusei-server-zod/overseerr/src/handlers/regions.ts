import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.array(
      z.object({
        iso_3166_1: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        english_name: z
          .string()
          .meta({ examples: ['United States of America'] })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
