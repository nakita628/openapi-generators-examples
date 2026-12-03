import { os } from '@orpc/server'
import { AcceptancePaymentSessionCaptureSucceededEventSchema } from '../components'

export const postAcceptancePaymentSessionCaptureSucceeded = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionCaptureSucceeded',
    tags: ['Payment Sessions'],
    summary: 'Payment session capture succeeded',
    description:
      'Triggered when the `acceptance.payment_session.capture_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionCaptureSucceededEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
