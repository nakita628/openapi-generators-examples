import { os } from '@orpc/server'
import * as v from 'valibot'
import { LiteratureBaseResponseSchema, LiteratureFullResponseSchema } from '../components'

export const getLiterature = os
  .route({
    method: 'GET',
    path: '/literature',
    tags: ['Literature'],
    description: 'Retrival of a single literature',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(LiteratureFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiteratureSearch = os
  .route({
    method: 'GET',
    path: '/literature/search',
    tags: ['Literature'],
    description: 'Pagination over literature',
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
  .output(LiteratureBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiteratureSearch = os
  .route({
    method: 'POST',
    path: '/literature/search',
    tags: ['Literature'],
    description: 'Searching literature',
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
  .output(LiteratureBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
