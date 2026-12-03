import { os } from '@orpc/server'
import * as v from 'valibot'
import { OrderAddSchema } from '../components'

export const postOrderAddJson = os
  .route({
    method: 'POST',
    path: '/order.add.json',
    tags: ['order'],
    description: 'Add a new order to the cart.',
    successDescription: 'successful operation',
  })
  .input(OrderAddSchema)
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ order_id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
