import { os } from '@orpc/server'
import * as v from 'valibot'
import { BookBaseResponseSchema, BookFullResponseSchema } from '../components'

export const getBook = os
  .route({ method: 'GET', path: '/book', tags: ['Book'], description: 'Retrival of a single book' })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(BookFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookSearch = os
  .route({
    method: 'GET',
    path: '/book/search',
    tags: ['Book'],
    description: 'Pagination over books',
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
  .output(BookBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookSearch = os
  .route({ method: 'POST', path: '/book/search', tags: ['Book'], description: 'Searching books' })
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
  .output(BookBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
