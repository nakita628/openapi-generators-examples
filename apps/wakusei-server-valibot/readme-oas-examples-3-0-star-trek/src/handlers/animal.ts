import { os } from '@orpc/server'
import * as v from 'valibot'
import { AnimalBaseResponseSchema, AnimalFullResponseSchema } from '../components'

export const getAnimal = os
  .route({
    method: 'GET',
    path: '/animal',
    tags: ['Animal'],
    description: 'Retrival of a single animal',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(AnimalFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimalSearch = os
  .route({
    method: 'GET',
    path: '/animal/search',
    tags: ['Animal'],
    description: 'Pagination over animals',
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
  .output(AnimalBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnimalSearch = os
  .route({
    method: 'POST',
    path: '/animal/search',
    tags: ['Animal'],
    description: 'Searching animals',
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
  .output(AnimalBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
