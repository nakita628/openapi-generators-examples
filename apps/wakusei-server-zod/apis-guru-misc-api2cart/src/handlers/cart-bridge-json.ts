import { os } from '@orpc/server'
import * as z from 'zod'

export const getCartBridgeJson = os
  .route({
    method: 'GET',
    path: '/cart.bridge.json',
    tags: ['cart'],
    description: 'Get bridge key and store key',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      result: z
        .object({ bridge: z.string().exactOptional(), store_key: z.string().exactOptional() })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
