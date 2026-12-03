import { os } from '@orpc/server'
import { AcceptancePaymentSessionVoidSucceededEventSchema } from '../components'

export const postAcceptancePaymentSessionVoidSucceeded = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionVoidSucceeded',
    tags: ['Payment Sessions'],
    summary: 'Payment session void succeeded',
    description:
      'Triggered when the `acceptance.payment_session.void_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionVoidSucceededEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
