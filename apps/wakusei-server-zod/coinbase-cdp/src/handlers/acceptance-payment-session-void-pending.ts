import { os } from '@orpc/server'
import { AcceptancePaymentSessionVoidPendingEventSchema } from '../components'

export const postAcceptancePaymentSessionVoidPending = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionVoidPending',
    tags: ['Payment Sessions'],
    summary: 'Payment session void pending',
    description:
      'Triggered when the `acceptance.payment_session.void_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionVoidPendingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
