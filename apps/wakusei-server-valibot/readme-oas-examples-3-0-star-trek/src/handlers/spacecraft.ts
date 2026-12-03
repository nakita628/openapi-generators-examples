import { os } from '@orpc/server'
import * as v from 'valibot'
import { SpacecraftBaseResponseSchema, SpacecraftFullResponseSchema } from '../components'

export const getSpacecraft = os
  .route({
    method: 'GET',
    path: '/spacecraft',
    tags: ['Spacecraft'],
    description: 'Retrival of a single spacecraft',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(SpacecraftFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacecraftSearch = os
  .route({
    method: 'GET',
    path: '/spacecraft/search',
    tags: ['Spacecraft'],
    description: 'Pagination over spacecrafts',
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
  .output(SpacecraftBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacecraftSearch = os
  .route({
    method: 'POST',
    path: '/spacecraft/search',
    tags: ['Spacecraft'],
    description: 'Searching spacecrafts',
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
  .output(SpacecraftBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
