import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      result: z.object({ tracking_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
