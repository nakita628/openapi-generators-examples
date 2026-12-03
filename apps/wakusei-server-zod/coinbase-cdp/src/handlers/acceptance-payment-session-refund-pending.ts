import { os } from '@orpc/server'
import { AcceptancePaymentSessionRefundPendingEventSchema } from '../components'

export const postAcceptancePaymentSessionRefundPending = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionRefundPending',
    tags: ['Payment Sessions'],
    summary: 'Payment session refund pending',
    description:
      'Triggered when the `acceptance.payment_session.refund_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionRefundPendingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
