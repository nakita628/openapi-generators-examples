import { os } from '@orpc/server'
import * as z from 'zod'
import { MovieBaseResponseSchema, MovieFullResponseSchema } from '../components'

export const getMovie = os
  .route({
    method: 'GET',
    path: '/movie',
    tags: ['Movie'],
    description: 'Retrival of a single movie',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(MovieFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMovieSearch = os
  .route({
    method: 'GET',
    path: '/movie/search',
    tags: ['Movie'],
    description: 'Pagination over movies',
  })
  .input(
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      apiKey: z.string().exactOptional(),
    }),
  )
  .output(MovieBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMovieSearch = os
  .route({
    method: 'POST',
    path: '/movie/search',
    tags: ['Movie'],
    description: 'Searching movies',
  })
  .input(
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      apiKey: z.string().exactOptional(),
    }),
  )
  .output(MovieBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
