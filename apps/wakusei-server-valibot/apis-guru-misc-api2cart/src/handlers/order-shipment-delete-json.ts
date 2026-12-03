import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteOrderShipmentDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/order.shipment.delete.json',
    tags: ['order'],
    description: "Delete order's shipment.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({ shipment_id: v.string(), order_id: v.string(), store_id: v.optional(v.string()) }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ status: v.pipe(v.number(), v.integer()) })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
