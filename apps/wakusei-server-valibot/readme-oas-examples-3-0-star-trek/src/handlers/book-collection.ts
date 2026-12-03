import { os } from '@orpc/server'
import * as v from 'valibot'
import { BookCollectionBaseResponseSchema, BookCollectionFullResponseSchema } from '../components'

export const getBookCollection = os
  .route({
    method: 'GET',
    path: '/bookCollection',
    tags: ['BookCollection'],
    description: 'Retrival of a single book collection',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(BookCollectionFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookCollectionSearch = os
  .route({
    method: 'GET',
    path: '/bookCollection/search',
    tags: ['BookCollection'],
    description: 'Pagination over book collections',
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
  .output(BookCollectionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookCollectionSearch = os
  .route({
    method: 'POST',
    path: '/bookCollection/search',
    tags: ['BookCollection'],
    description: 'Searching book collections',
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
  .output(BookCollectionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
