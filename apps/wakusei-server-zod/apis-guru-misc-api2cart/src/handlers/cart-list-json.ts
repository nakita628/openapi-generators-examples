import { os } from '@orpc/server'
import * as z from 'zod'

export const getCartListJson = os
  .route({
    method: 'GET',
    path: '/cart.list.json',
    tags: ['cart'],
    description: 'Get list of supported carts',
    deprecated: true,
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      result: z
        .object({
          supported_carts: z
            .array(
              z.object({
                cart_id: z.string().exactOptional(),
                cart_name: z.string().exactOptional(),
                cart_versions: z.string().exactOptional(),
                params: z.array(z.string()).exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
