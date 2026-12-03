import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteOrderShipmentDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/order.shipment.delete.json',
    tags: ['order'],
    description: "Delete order's shipment.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      shipment_id: z.string(),
      order_id: z.string(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ status: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
