import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      result: z.object({ shipment_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
