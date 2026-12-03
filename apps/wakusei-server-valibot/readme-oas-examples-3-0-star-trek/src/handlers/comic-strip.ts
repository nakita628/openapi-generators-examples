import { os } from '@orpc/server'
import * as v from 'valibot'
import { ComicStripBaseResponseSchema, ComicStripFullResponseSchema } from '../components'

export const getComicStrip = os
  .route({
    method: 'GET',
    path: '/comicStrip',
    tags: ['ComicStrip'],
    description: 'Retrival of a single comic strip',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(ComicStripFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComicStripSearch = os
  .route({
    method: 'GET',
    path: '/comicStrip/search',
    tags: ['ComicStrip'],
    description: 'Pagination over comic strips',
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
  .output(ComicStripBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComicStripSearch = os
  .route({
    method: 'POST',
    path: '/comicStrip/search',
    tags: ['ComicStrip'],
    description: 'Searching comic strips',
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
  .output(ComicStripBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
