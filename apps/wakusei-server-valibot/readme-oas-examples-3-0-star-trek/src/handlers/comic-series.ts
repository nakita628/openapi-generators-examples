import { os } from '@orpc/server'
import * as v from 'valibot'
import { ComicSeriesBaseResponseSchema, ComicSeriesFullResponseSchema } from '../components'

export const getComicSeries = os
  .route({
    method: 'GET',
    path: '/comicSeries',
    tags: ['ComicSeries'],
    description: 'Retrival of a single comic series',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(ComicSeriesFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComicSeriesSearch = os
  .route({
    method: 'GET',
    path: '/comicSeries/search',
    tags: ['ComicSeries'],
    description: 'Pagination over comic series',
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
  .output(ComicSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComicSeriesSearch = os
  .route({
    method: 'POST',
    path: '/comicSeries/search',
    tags: ['ComicSeries'],
    description: 'Searching comic series',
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
  .output(ComicSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
