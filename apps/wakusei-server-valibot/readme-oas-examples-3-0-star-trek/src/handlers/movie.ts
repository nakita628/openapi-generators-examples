import { os } from '@orpc/server'
import * as v from 'valibot'
import { MovieBaseResponseSchema, MovieFullResponseSchema } from '../components'

export const getMovie = os
  .route({
    method: 'GET',
    path: '/movie',
    tags: ['Movie'],
    description: 'Retrival of a single movie',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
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
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      apiKey: v.optional(v.string()),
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
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort: v.optional(v.string()),
      apiKey: v.optional(v.string()),
    }),
  )
  .output(MovieBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
