import { os } from '@orpc/server'
import * as v from 'valibot'
import { SpeciesBaseResponseSchema, SpeciesFullResponseSchema } from '../components'

export const getSpecies = os
  .route({
    method: 'GET',
    path: '/species',
    tags: ['Species'],
    description: 'Retrival of a single species',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(SpeciesFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpeciesSearch = os
  .route({
    method: 'GET',
    path: '/species/search',
    tags: ['Species'],
    description: 'Pagination over species',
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
  .output(SpeciesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpeciesSearch = os
  .route({
    method: 'POST',
    path: '/species/search',
    tags: ['Species'],
    description: 'Searching species',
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
  .output(SpeciesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
