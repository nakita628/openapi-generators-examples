import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGenresMovie = os
  .route({
    method: 'GET',
    path: '/genres/movie',
    tags: ['tmdb'],
    summary: 'Get list of official TMDB movie genres',
    description: 'Returns a list of genres in a JSON array.',
    successDescription: 'Results',
  })
  .input(v.object({ language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))) }))
  .output(
    v.array(
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.metadata({ examples: [10751] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Family'] })),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenresTv = os
  .route({
    method: 'GET',
    path: '/genres/tv',
    tags: ['tmdb'],
    summary: 'Get list of official TMDB movie genres',
    description: 'Returns a list of genres in a JSON array.',
    successDescription: 'Results',
  })
  .input(v.object({ language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))) }))
  .output(
    v.array(
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.metadata({ examples: [18] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Drama'] })),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
