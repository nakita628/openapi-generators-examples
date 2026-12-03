import { os } from '@orpc/server'
import { AcceptancePaymentSessionCreatedEventSchema } from '../components'

export const postAcceptancePaymentSessionCreated = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionCreated',
    tags: ['Payment Sessions'],
    summary: 'Payment session created',
    description:
      'Triggered when the `acceptance.payment_session.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
