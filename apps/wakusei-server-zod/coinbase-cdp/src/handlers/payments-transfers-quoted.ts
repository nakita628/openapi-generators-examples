import { os } from '@orpc/server'
import { PaymentsTransfersQuotedEventSchema } from '../components'

export const postPaymentsTransfersQuoted = os
  .route({
    method: 'POST',
    path: '/paymentsTransfersQuoted',
    tags: ['Transfers'],
    summary: 'Payments transfers quoted',
    description:
      'Triggered when the `payments.transfers.quoted` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(PaymentsTransfersQuotedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
