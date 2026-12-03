import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteOrderShipmentDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/order.shipment.delete.json',
    tags: ['order'],
    description: "Delete order's shipment.",
    successDescription: 'successful operation',
  })
  .input(
    type({ shipment_id: type('string'), order_id: type('string'), 'store_id?': type('string') }),
  )
  .output(
    type({
      'result?': type({ 'status?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
