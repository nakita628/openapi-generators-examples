import { os } from '@orpc/server'
import * as v from 'valibot'
import { ComicsBaseResponseSchema, ComicsFullResponseSchema } from '../components'

export const getComics = os
  .route({
    method: 'GET',
    path: '/comics',
    tags: ['Comics'],
    description: 'Retrival of a single comics',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(ComicsFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComicsSearch = os
  .route({
    method: 'GET',
    path: '/comics/search',
    tags: ['Comics'],
    description: 'Pagination over comics',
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
  .output(ComicsBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComicsSearch = os
  .route({
    method: 'POST',
    path: '/comics/search',
    tags: ['Comics'],
    description: 'Searching comics',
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
  .output(ComicsBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
