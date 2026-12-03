import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrderShipmentUpdateSchema } from '../components'

export const putOrderShipmentUpdateJson = os
  .route({
    method: 'PUT',
    path: '/order.shipment.update.json',
    tags: ['order'],
    description: "Update order's shipment information.",
    successDescription: 'successful operation',
  })
  .input(OrderShipmentUpdateSchema)
  .output(
    type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
