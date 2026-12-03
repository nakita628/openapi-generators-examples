import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        result: v.partial(v.object({ tracking_id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
