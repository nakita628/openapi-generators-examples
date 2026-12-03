import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.array(
      v.partial(
        v.object({
          iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
          english_name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
