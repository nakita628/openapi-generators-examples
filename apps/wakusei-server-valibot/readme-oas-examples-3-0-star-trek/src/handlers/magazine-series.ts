import { os } from '@orpc/server'
import * as v from 'valibot'
import { MagazineSeriesBaseResponseSchema, MagazineSeriesFullResponseSchema } from '../components'

export const getMagazineSeries = os
  .route({
    method: 'GET',
    path: '/magazineSeries',
    tags: ['MagazineSeries'],
    description: 'Retrival of a single magazine series',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(MagazineSeriesFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMagazineSeriesSearch = os
  .route({
    method: 'GET',
    path: '/magazineSeries/search',
    tags: ['MagazineSeries'],
    description: 'Pagination over magazine series',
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
  .output(MagazineSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMagazineSeriesSearch = os
  .route({
    method: 'POST',
    path: '/magazineSeries/search',
    tags: ['MagazineSeries'],
    description: 'Searching magazine series',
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
  .output(MagazineSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
