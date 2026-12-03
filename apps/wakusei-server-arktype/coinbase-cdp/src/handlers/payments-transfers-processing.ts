import { os } from '@orpc/server'
import { PaymentsTransfersProcessingEventSchema } from '../components'

export const postPaymentsTransfersProcessing = os
  .route({
    method: 'POST',
    path: '/paymentsTransfersProcessing',
    tags: ['Transfers'],
    summary: 'Payments transfers processing',
    description:
      'Triggered when the `payments.transfers.processing` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(PaymentsTransfersProcessingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
