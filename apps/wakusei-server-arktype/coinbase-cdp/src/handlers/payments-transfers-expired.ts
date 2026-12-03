import { os } from '@orpc/server'
import { PaymentsTransfersExpiredEventSchema } from '../components'

export const postPaymentsTransfersExpired = os
  .route({
    method: 'POST',
    path: '/paymentsTransfersExpired',
    tags: ['Transfers'],
    summary: 'Payments transfers expired',
    description:
      'Triggered when the `payments.transfers.expired` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(PaymentsTransfersExpiredEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
