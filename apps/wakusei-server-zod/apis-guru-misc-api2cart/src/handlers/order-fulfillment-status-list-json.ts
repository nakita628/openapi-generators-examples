import { os } from '@orpc/server'
import * as z from 'zod'

export const getOrderFulfillmentStatusListJson = os
  .route({
    method: 'GET',
    path: '/order.fulfillment_status.list.json',
    tags: ['order'],
    description: 'Retrieve list of fulfillment statuses',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      result: z
        .object({
          order_fulfillment_statuses: z
            .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
            .exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
