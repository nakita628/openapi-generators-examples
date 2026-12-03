import { os } from '@orpc/server'
import * as z from 'zod'

export const getLanguages = os
  .route({
    method: 'GET',
    path: '/languages',
    tags: ['tmdb'],
    summary: 'Languages supported by TMDB',
    description: 'Returns a list of languages in a JSON object.',
    successDescription: 'Results',
  })
  .output(
    z.array(
      z.object({
        iso_639_1: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        english_name: z
          .string()
          .meta({ examples: ['English'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['English'] })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
