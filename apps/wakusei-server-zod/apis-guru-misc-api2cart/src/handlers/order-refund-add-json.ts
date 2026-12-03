import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      result: z.object({ refund_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
