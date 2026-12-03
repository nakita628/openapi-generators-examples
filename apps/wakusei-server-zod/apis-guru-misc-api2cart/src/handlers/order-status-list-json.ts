import { os } from '@orpc/server'
import * as z from 'zod'

export const getOrderStatusListJson = os
  .route({
    method: 'GET',
    path: '/order.status.list.json',
    tags: ['order'],
    description: 'Retrieve list of statuses',
    successDescription: 'successful operation',
  })
  .input(z.object({ store_id: z.string().exactOptional() }))
  .output(
    z.object({
      result: z
        .object({
          cart_order_statuses: z
            .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
            .exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
