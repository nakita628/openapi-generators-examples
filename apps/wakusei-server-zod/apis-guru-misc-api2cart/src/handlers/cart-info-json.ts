import { os } from '@orpc/server'
import * as z from 'zod'
import { CartSchema } from '../components'

export const getCartInfoJson = os
  .route({
    method: 'GET',
    path: '/cart.info.json',
    tags: ['cart'],
    description: 'Get cart information',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      params: z.string().default('store_name,store_url,db_prefix').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: CartSchema.exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
