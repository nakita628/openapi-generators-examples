import { os } from '@orpc/server'
import { type } from 'arktype'
import { BasketLiveShippingServiceSchema } from '../components'

export const getBasketLiveShippingServiceListJson = os
  .route({
    method: 'GET',
    path: '/basket.live_shipping_service.list.json',
    tags: ['basket'],
    description: 'Retrieve a list of live shipping rate services. (Beta)',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'store_id?': type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'result?': type({ 'live_shipping_services?': type(BasketLiveShippingServiceSchema).array() }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
