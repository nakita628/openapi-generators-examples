import { os } from '@orpc/server'
import * as v from 'valibot'
import { OrderRefundAddSchema } from '../components'

export const postOrderRefundAddJson = os
  .route({
    method: 'POST',
    path: '/order.refund.add.json',
    tags: ['order'],
    description: 'Add a refund to the order.',
    successDescription: 'successful operation',
  })
  .input(OrderRefundAddSchema)
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ refund_id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
