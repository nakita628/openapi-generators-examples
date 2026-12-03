import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCartBridgeJson = os
  .route({
    method: 'GET',
    path: '/cart.bridge.json',
    tags: ['cart'],
    description: 'Get bridge key and store key',
    successDescription: 'successful operation',
  })
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ bridge: v.string(), store_key: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
