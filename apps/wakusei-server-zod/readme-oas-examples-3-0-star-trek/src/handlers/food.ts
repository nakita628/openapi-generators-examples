import { os } from '@orpc/server'
import * as z from 'zod'
import { FoodBaseResponseSchema, FoodFullResponseSchema } from '../components'

export const getFood = os
  .route({ method: 'GET', path: '/food', tags: ['Food'], description: 'Retrival of a single food' })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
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
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      apiKey: z.string().exactOptional(),
    }),
  )
  .output(FoodBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoodSearch = os
  .route({ method: 'POST', path: '/food/search', tags: ['Food'], description: 'Searching foods' })
  .input(
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      apiKey: z.string().exactOptional(),
    }),
  )
  .output(FoodBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
