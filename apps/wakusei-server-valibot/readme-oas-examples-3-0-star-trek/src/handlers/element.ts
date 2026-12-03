import { os } from '@orpc/server'
import * as v from 'valibot'
import { ElementBaseResponseSchema, ElementFullResponseSchema } from '../components'

export const getElement = os
  .route({
    method: 'GET',
    path: '/element',
    tags: ['Element'],
    description: 'Retrival of a single element',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(ElementFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getElementSearch = os
  .route({
    method: 'GET',
    path: '/element/search',
    tags: ['Element'],
    description: 'Pagination over elements',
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
  .output(ElementBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postElementSearch = os
  .route({
    method: 'POST',
    path: '/element/search',
    tags: ['Element'],
    description: 'Searching elements',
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
  .output(ElementBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
