import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
