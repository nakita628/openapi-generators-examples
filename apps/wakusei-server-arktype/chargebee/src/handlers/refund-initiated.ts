import { os } from '@orpc/server'
import { RefundInitiatedEventSchema } from '../components'

export const postRefundInitiated = os
  .route({
    method: 'POST',
    path: '/refund_initiated',
    summary: 'Triggered when a refund is initiated via direct debit.',
    description:
      'Triggered when a refund is initiated using the `direct_debit` payment method, or when a transaction enters the `in_progress` status due to asynchronous processing at the payment gateway.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(RefundInitiatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
