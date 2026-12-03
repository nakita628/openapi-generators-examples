import { os } from '@orpc/server'
import { type } from 'arktype'

export const postBasketLiveShippingServiceCreateJson = os
  .route({
    method: 'POST',
    path: '/basket.live_shipping_service.create.json',
    tags: ['basket'],
    description: 'Create live shipping rate service. (Beta)',
    successDescription: 'successful operation',
  })
  .input(type({ 'store_id?': type('string'), name: type('string'), callback: type('string') }))
  .output(
    type({
      'result?': type({ 'id?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
