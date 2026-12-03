import { os } from '@orpc/server'
import * as v from 'valibot'
import { ComicCollectionBaseResponseSchema, ComicCollectionFullResponseSchema } from '../components'

export const getComicCollection = os
  .route({
    method: 'GET',
    path: '/comicCollection',
    tags: ['ComicCollection'],
    description: 'Retrival of a single comic collection',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(ComicCollectionFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComicCollectionSearch = os
  .route({
    method: 'GET',
    path: '/comicCollection/search',
    tags: ['ComicCollection'],
    description: 'Pagination over comic collections',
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
  .output(ComicCollectionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComicCollectionSearch = os
  .route({
    method: 'POST',
    path: '/comicCollection/search',
    tags: ['ComicCollection'],
    description: 'Searching comic collections',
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
  .output(ComicCollectionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
