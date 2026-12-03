import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AstronomicalObjectBaseResponseSchema,
  AstronomicalObjectFullResponseSchema,
} from '../components'

export const getAstronomicalObject = os
  .route({
    method: 'GET',
    path: '/astronomicalObject',
    tags: ['AstronomicalObject'],
    description: 'Retrival of a single astronomical object',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(AstronomicalObjectFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAstronomicalObjectSearch = os
  .route({
    method: 'GET',
    path: '/astronomicalObject/search',
    tags: ['AstronomicalObject'],
    description: 'Pagination over astronomical objects',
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
  .output(AstronomicalObjectBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAstronomicalObjectSearch = os
  .route({
    method: 'POST',
    path: '/astronomicalObject/search',
    tags: ['AstronomicalObject'],
    description: 'Searching astronomical objects',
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
  .output(AstronomicalObjectBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
