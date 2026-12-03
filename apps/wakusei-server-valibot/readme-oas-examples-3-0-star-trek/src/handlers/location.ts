import { os } from '@orpc/server'
import * as v from 'valibot'
import { LocationBaseResponseSchema, LocationFullResponseSchema } from '../components'

export const getLocation = os
  .route({
    method: 'GET',
    path: '/location',
    tags: ['Location'],
    description: 'Retrival of a single location',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(LocationFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationSearch = os
  .route({
    method: 'GET',
    path: '/location/search',
    tags: ['Location'],
    description: 'Pagination over locations',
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
  .output(LocationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationSearch = os
  .route({
    method: 'POST',
    path: '/location/search',
    tags: ['Location'],
    description: 'Searching locations',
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
  .output(LocationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
