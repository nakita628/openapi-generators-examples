import { os } from '@orpc/server'
import * as v from 'valibot'
import { OccupationBaseResponseSchema, OccupationFullResponseSchema } from '../components'

export const getOccupation = os
  .route({
    method: 'GET',
    path: '/occupation',
    tags: ['Occupation'],
    description: 'Retrival of a single occupation',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(OccupationFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupationSearch = os
  .route({
    method: 'GET',
    path: '/occupation/search',
    tags: ['Occupation'],
    description: 'Pagination over occupations',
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
  .output(OccupationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOccupationSearch = os
  .route({
    method: 'POST',
    path: '/occupation/search',
    tags: ['Occupation'],
    description: 'Searching occupations',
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
  .output(OccupationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
