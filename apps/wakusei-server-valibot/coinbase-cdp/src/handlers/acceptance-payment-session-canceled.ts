import { os } from '@orpc/server'
import { AcceptancePaymentSessionCanceledEventSchema } from '../components'

export const postAcceptancePaymentSessionCanceled = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionCanceled',
    tags: ['Payment Sessions'],
    summary: 'Payment session canceled',
    description:
      'Triggered when the `acceptance.payment_session.canceled` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionCanceledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
