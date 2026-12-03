import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrderShipmentAddSchema } from '../components'

export const postOrderShipmentAddJson = os
  .route({
    method: 'POST',
    path: '/order.shipment.add.json',
    tags: ['order'],
    description: 'Add a shipment to the order.',
    successDescription: 'successful operation',
  })
  .input(OrderShipmentAddSchema)
  .output(
    type({
      'result?': type({ 'shipment_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
