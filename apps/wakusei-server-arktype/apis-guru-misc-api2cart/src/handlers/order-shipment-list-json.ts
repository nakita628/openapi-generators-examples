import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseOrderShipmentListSchema } from '../components'

export const getOrderShipmentListJson = os
  .route({
    method: 'GET',
    path: '/order.shipment.list.json',
    tags: ['order'],
    description: 'Get list of shipments by orders.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      order_id: type('string'),
      'page_cursor?': type('string'),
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
      'created_from?': type('string'),
      'created_to?': type('string'),
      'modified_from?': type('string'),
      'modified_to?': type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(ModelResponseOrderShipmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
