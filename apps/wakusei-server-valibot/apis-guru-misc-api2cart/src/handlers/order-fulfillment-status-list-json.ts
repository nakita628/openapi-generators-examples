import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOrderFulfillmentStatusListJson = os
  .route({
    method: 'GET',
    path: '/order.fulfillment_status.list.json',
    tags: ['order'],
    description: 'Retrieve list of fulfillment statuses',
    successDescription: 'successful operation',
  })
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({
            order_fulfillment_statuses: v.array(
              v.partial(v.object({ id: v.string(), name: v.string() })),
            ),
          }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
