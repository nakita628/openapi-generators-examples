import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOrderStatusListJson = os
  .route({
    method: 'GET',
    path: '/order.status.list.json',
    tags: ['order'],
    description: 'Retrieve list of statuses',
    successDescription: 'successful operation',
  })
  .input(v.object({ store_id: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({
            cart_order_statuses: v.array(v.partial(v.object({ id: v.string(), name: v.string() }))),
          }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
