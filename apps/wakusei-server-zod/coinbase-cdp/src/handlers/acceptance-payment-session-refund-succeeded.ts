import { os } from '@orpc/server'
import { AcceptancePaymentSessionRefundSucceededEventSchema } from '../components'

export const postAcceptancePaymentSessionRefundSucceeded = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionRefundSucceeded',
    tags: ['Payment Sessions'],
    summary: 'Payment session refund succeeded',
    description:
      'Triggered when the `acceptance.payment_session.refund_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionRefundSucceededEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
