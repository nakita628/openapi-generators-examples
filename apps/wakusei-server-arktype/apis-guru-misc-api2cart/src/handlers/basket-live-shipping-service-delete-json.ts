import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteBasketLiveShippingServiceDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/basket.live_shipping_service.delete.json',
    tags: ['basket'],
    description: 'Delete live shipping rate service. (Beta)',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'result?': type({ 'status?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
