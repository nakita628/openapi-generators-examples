import { os } from '@orpc/server'
import { AcceptancePaymentSessionCapturePendingEventSchema } from '../components'

export const postAcceptancePaymentSessionCapturePending = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionCapturePending',
    tags: ['Payment Sessions'],
    summary: 'Payment session capture pending',
    description:
      'Triggered when the `acceptance.payment_session.capture_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionCapturePendingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
