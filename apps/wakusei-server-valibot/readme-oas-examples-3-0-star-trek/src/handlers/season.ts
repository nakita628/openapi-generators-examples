import { os } from '@orpc/server'
import * as v from 'valibot'
import { SeasonBaseResponseSchema, SeasonFullResponseSchema } from '../components'

export const getSeason = os
  .route({
    method: 'GET',
    path: '/season',
    tags: ['Season'],
    description: 'Retrival of a single season',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(SeasonFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeasonSearch = os
  .route({
    method: 'GET',
    path: '/season/search',
    tags: ['Season'],
    description: 'Pagination over seasons',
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
  .output(SeasonBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeasonSearch = os
  .route({
    method: 'POST',
    path: '/season/search',
    tags: ['Season'],
    description: 'Searching seasons',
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
  .output(SeasonBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
