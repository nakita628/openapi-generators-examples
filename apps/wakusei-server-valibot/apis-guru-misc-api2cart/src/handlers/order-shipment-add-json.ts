import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        result: v.partial(v.object({ shipment_id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
