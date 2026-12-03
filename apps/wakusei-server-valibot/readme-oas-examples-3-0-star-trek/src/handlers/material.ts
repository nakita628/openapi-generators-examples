import { os } from '@orpc/server'
import * as v from 'valibot'
import { MaterialBaseResponseSchema, MaterialFullResponseSchema } from '../components'

export const getMaterial = os
  .route({
    method: 'GET',
    path: '/material',
    tags: ['Material'],
    description: 'Retrival of a single material',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(MaterialFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMaterialSearch = os
  .route({
    method: 'GET',
    path: '/material/search',
    tags: ['Material'],
    description: 'Pagination over materials',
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
  .output(MaterialBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMaterialSearch = os
  .route({
    method: 'POST',
    path: '/material/search',
    tags: ['Material'],
    description: 'Searching materials',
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
  .output(MaterialBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
