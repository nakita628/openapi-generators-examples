import { os } from '@orpc/server'
import { AcceptancePaymentSessionRefundFailedEventSchema } from '../components'

export const postAcceptancePaymentSessionRefundFailed = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionRefundFailed',
    tags: ['Payment Sessions'],
    summary: 'Payment session refund failed',
    description:
      'Triggered when the `acceptance.payment_session.refund_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionRefundFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
