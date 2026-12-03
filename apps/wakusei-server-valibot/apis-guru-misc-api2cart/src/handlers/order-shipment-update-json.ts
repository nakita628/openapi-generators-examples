import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
