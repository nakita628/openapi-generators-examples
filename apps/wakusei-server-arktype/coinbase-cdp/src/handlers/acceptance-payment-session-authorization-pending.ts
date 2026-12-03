import { os } from '@orpc/server'
import { AcceptancePaymentSessionAuthorizationPendingEventSchema } from '../components'

export const postAcceptancePaymentSessionAuthorizationPending = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionAuthorizationPending',
    tags: ['Payment Sessions'],
    summary: 'Payment session authorization pending',
    description:
      'Triggered when the `acceptance.payment_session.authorization_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionAuthorizationPendingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
