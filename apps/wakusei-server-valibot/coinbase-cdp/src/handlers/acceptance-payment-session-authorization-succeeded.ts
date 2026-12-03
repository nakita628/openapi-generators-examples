import { os } from '@orpc/server'
import { AcceptancePaymentSessionAuthorizationSucceededEventSchema } from '../components'

export const postAcceptancePaymentSessionAuthorizationSucceeded = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionAuthorizationSucceeded',
    tags: ['Payment Sessions'],
    summary: 'Payment session authorization succeeded',
    description:
      'Triggered when the `acceptance.payment_session.authorization_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionAuthorizationSucceededEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
