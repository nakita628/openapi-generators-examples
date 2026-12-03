import { os } from '@orpc/server'
import * as z from 'zod'

export const getCartConfigJson = os
  .route({
    method: 'GET',
    path: '/cart.config.json',
    tags: ['cart'],
    description: 'Get list of cart configs',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      params: z.string().default('store_name,store_url,db_prefix').exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          db_prefix: z.string().exactOptional(),
          store_name: z.string().exactOptional(),
          store_url: z.string().exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
