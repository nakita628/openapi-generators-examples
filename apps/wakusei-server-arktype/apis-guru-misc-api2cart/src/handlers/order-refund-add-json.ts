import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'result?': type({ 'refund_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
