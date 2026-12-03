import { os } from '@orpc/server'
import * as v from 'valibot'
import { EpisodeBaseResponseSchema, EpisodeFullResponseSchema } from '../components'

export const getEpisode = os
  .route({
    method: 'GET',
    path: '/episode',
    tags: ['Episode'],
    description: 'Retrival of a single episode',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(EpisodeFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpisodeSearch = os
  .route({
    method: 'GET',
    path: '/episode/search',
    tags: ['Episode'],
    description: 'Pagination over episodes',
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
  .output(EpisodeBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEpisodeSearch = os
  .route({
    method: 'POST',
    path: '/episode/search',
    tags: ['Episode'],
    description: 'Searching episodes',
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
  .output(EpisodeBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
