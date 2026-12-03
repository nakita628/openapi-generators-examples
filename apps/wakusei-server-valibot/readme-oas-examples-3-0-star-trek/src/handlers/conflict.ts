import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConflictBaseResponseSchema, ConflictFullResponseSchema } from '../components'

export const getConflict = os
  .route({
    method: 'GET',
    path: '/conflict',
    tags: ['Conflict'],
    description: 'Retrival of a single conflict',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(ConflictFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConflictSearch = os
  .route({
    method: 'GET',
    path: '/conflict/search',
    tags: ['Conflict'],
    description: 'Pagination over conflicts',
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
  .output(ConflictBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConflictSearch = os
  .route({
    method: 'POST',
    path: '/conflict/search',
    tags: ['Conflict'],
    description: 'Searching conflicts',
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
  .output(ConflictBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
