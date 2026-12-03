import { os } from '@orpc/server'
import * as z from 'zod'

export const getGenresMovie = os
  .route({
    method: 'GET',
    path: '/genres/movie',
    tags: ['tmdb'],
    summary: 'Get list of official TMDB movie genres',
    description: 'Returns a list of genres in a JSON array.',
    successDescription: 'Results',
  })
  .input(
    z.object({
      language: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        id: z
          .number()
          .meta({ examples: [10751] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Family'] })
          .exactOptional(),
      }),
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
  .input(
    z.object({
      language: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        id: z
          .number()
          .meta({ examples: [18] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Drama'] })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
