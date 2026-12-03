import { os } from '@orpc/server'
import { PaymentsTransfersCompletedEventSchema } from '../components'

export const postPaymentsTransfersCompleted = os
  .route({
    method: 'POST',
    path: '/paymentsTransfersCompleted',
    tags: ['Transfers'],
    summary: 'Payments transfers completed',
    description:
      'Triggered when the `payments.transfers.completed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(PaymentsTransfersCompletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
