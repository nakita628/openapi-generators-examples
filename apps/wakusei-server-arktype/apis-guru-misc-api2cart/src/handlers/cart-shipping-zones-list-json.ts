import { os } from '@orpc/server'
import { type } from 'arktype'
import { CartShippingZoneSchema } from '../components'

export const getCartShippingZonesListJson = os
  .route({
    method: 'GET',
    path: '/cart.shipping_zones.list.json',
    tags: ['cart'],
    description: 'Get list of shipping zones',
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
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
    }),
  )
  .output(
    type({
      'result?': CartShippingZoneSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
