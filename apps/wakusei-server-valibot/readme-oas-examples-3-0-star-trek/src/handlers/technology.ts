import { os } from '@orpc/server'
import * as v from 'valibot'
import { TechnologyBaseResponseSchema, TechnologyFullResponseSchema } from '../components'

export const getTechnology = os
  .route({
    method: 'GET',
    path: '/technology',
    tags: ['Technology'],
    description: 'Retrival of a single technology',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(TechnologyFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTechnologySearch = os
  .route({
    method: 'GET',
    path: '/technology/search',
    tags: ['Technology'],
    description: 'Pagination over technology',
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
  .output(TechnologyBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTechnologySearch = os
  .route({
    method: 'POST',
    path: '/technology/search',
    tags: ['Technology'],
    description: 'Searching technology',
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
  .output(TechnologyBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
