import { os } from '@orpc/server'
import * as z from 'zod'

export const getAccountCartListJson = os
  .route({
    method: 'GET',
    path: '/account.cart.list.json',
    tags: ['account'],
    description: 'Get list of carts.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      params: z.string().default('force_all').exactOptional(),
      exclude: z.string().exactOptional(),
      request_from_date: z.string().exactOptional(),
      request_to_date: z.string().exactOptional(),
      store_url: z.string().exactOptional(),
      store_key: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          carts: z
            .array(
              z.object({
                cart_id: z.string().exactOptional(),
                id: z.string().exactOptional(),
                store_key: z.string().exactOptional(),
                total_calls: z.string().exactOptional(),
                url: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          carts_count: z.int().exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
