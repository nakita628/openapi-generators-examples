import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrderShipmentTrackingAddSchema } from '../components'

export const postOrderShipmentTrackingAddJson = os
  .route({
    method: 'POST',
    path: '/order.shipment.tracking.add.json',
    tags: ['order'],
    description: "Add order shipment's tracking info.",
    successDescription: 'successful operation',
  })
  .input(OrderShipmentTrackingAddSchema)
  .output(
    type({
      'result?': type({ 'tracking_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
