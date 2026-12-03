import { os } from '@orpc/server'
import * as v from 'valibot'
import { PerformerBaseResponseSchema, PerformerFullResponseSchema } from '../components'

export const getPerformer = os
  .route({
    method: 'GET',
    path: '/performer',
    tags: ['Performer'],
    description: 'Retrival of a single performer',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(PerformerFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPerformerSearch = os
  .route({
    method: 'GET',
    path: '/performer/search',
    tags: ['Performer'],
    description: 'Pagination over performers',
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
  .output(PerformerBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPerformerSearch = os
  .route({
    method: 'POST',
    path: '/performer/search',
    tags: ['Performer'],
    description: 'Searching performers',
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
  .output(PerformerBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
