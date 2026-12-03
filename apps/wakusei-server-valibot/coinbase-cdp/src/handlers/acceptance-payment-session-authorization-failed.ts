import { os } from '@orpc/server'
import { AcceptancePaymentSessionAuthorizationFailedEventSchema } from '../components'

export const postAcceptancePaymentSessionAuthorizationFailed = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionAuthorizationFailed',
    tags: ['Payment Sessions'],
    summary: 'Payment session authorization failed',
    description:
      'Triggered when the `acceptance.payment_session.authorization_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionAuthorizationFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
