import { os } from '@orpc/server'
import { AcceptancePaymentSessionCaptureFailedEventSchema } from '../components'

export const postAcceptancePaymentSessionCaptureFailed = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionCaptureFailed',
    tags: ['Payment Sessions'],
    summary: 'Payment session capture failed',
    description:
      'Triggered when the `acceptance.payment_session.capture_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionCaptureFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
