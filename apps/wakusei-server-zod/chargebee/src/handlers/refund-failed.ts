import { os } from '@orpc/server'
import { RefundFailedEventSchema } from '../components'

export const postRefundFailed = os
  .route({
    method: 'POST',
    path: '/refund_failed',
    summary: 'Triggered when a refund attempt fails at the gateway.',
    description: 'Triggered when a refund attempt fails at the gateway.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(RefundFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
