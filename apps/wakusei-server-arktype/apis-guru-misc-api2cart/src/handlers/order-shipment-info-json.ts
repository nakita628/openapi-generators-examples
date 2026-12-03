import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseOrderShipmentListSchema } from '../components'

export const getOrderShipmentInfoJson = os
  .route({
    method: 'GET',
    path: '/order.shipment.info.json',
    tags: ['order'],
    description: 'Get information of shipment.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string'),
      order_id: type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(ModelResponseOrderShipmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
