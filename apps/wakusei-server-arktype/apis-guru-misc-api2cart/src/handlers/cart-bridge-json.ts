import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCartBridgeJson = os
  .route({
    method: 'GET',
    path: '/cart.bridge.json',
    tags: ['cart'],
    description: 'Get bridge key and store key',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'result?': type({ 'bridge?': 'string', 'store_key?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
