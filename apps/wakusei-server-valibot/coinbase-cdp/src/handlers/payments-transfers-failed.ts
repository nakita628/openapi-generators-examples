import { os } from '@orpc/server'
import { PaymentsTransfersFailedEventSchema } from '../components'

export const postPaymentsTransfersFailed = os
  .route({
    method: 'POST',
    path: '/paymentsTransfersFailed',
    tags: ['Transfers'],
    summary: 'Payments transfers failed',
    description:
      'Triggered when the `payments.transfers.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(PaymentsTransfersFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
