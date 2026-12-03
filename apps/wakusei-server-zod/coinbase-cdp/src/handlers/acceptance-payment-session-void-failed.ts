import { os } from '@orpc/server'
import { AcceptancePaymentSessionVoidFailedEventSchema } from '../components'

export const postAcceptancePaymentSessionVoidFailed = os
  .route({
    method: 'POST',
    path: '/acceptancePaymentSessionVoidFailed',
    tags: ['Payment Sessions'],
    summary: 'Payment session void failed',
    description:
      'Triggered when the `acceptance.payment_session.void_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptancePaymentSessionVoidFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
