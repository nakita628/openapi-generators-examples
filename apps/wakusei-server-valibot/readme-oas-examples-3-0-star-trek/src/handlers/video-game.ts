import { os } from '@orpc/server'
import * as v from 'valibot'
import { VideoGameBaseResponseSchema, VideoGameFullResponseSchema } from '../components'

export const getVideoGame = os
  .route({
    method: 'GET',
    path: '/videoGame',
    tags: ['VideoGame'],
    description: 'Retrival of a single video game',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(VideoGameFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideoGameSearch = os
  .route({
    method: 'GET',
    path: '/videoGame/search',
    tags: ['VideoGame'],
    description: 'Pagination over video games',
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
  .output(VideoGameBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideoGameSearch = os
  .route({
    method: 'POST',
    path: '/videoGame/search',
    tags: ['VideoGame'],
    description: 'Searching video games',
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
  .output(VideoGameBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
