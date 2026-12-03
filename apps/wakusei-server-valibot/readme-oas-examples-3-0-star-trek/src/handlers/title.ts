import { os } from '@orpc/server'
import * as v from 'valibot'
import { TitleBaseResponseSchema, TitleFullResponseSchema } from '../components'

export const getTitle = os
  .route({
    method: 'GET',
    path: '/title',
    tags: ['Title'],
    description: 'Retrival of a single title',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(TitleFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTitleSearch = os
  .route({
    method: 'GET',
    path: '/title/search',
    tags: ['Title'],
    description: 'Pagination over titles',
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
  .output(TitleBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTitleSearch = os
  .route({
    method: 'POST',
    path: '/title/search',
    tags: ['Title'],
    description: 'Searching titles',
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
  .output(TitleBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
