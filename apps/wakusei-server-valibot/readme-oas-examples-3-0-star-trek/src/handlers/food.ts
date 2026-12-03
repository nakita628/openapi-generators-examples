import { os } from '@orpc/server'
import * as v from 'valibot'
import { FoodBaseResponseSchema, FoodFullResponseSchema } from '../components'

export const getFood = os
  .route({ method: 'GET', path: '/food', tags: ['Food'], description: 'Retrival of a single food' })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(FoodFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodSearch = os
  .route({
    method: 'GET',
    path: '/food/search',
    tags: ['Food'],
    description: 'Pagination over foods',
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
  .output(FoodBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoodSearch = os
  .route({ method: 'POST', path: '/food/search', tags: ['Food'], description: 'Searching foods' })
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
  .output(FoodBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
