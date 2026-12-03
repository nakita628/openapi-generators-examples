import { os } from '@orpc/server'
import { OnrampTransactionCreatedEventSchema } from '../components'

export const postOnrampTransactionCreated = os
  .route({
    method: 'POST',
    path: '/onrampTransactionCreated',
    tags: ['Onramp'],
    summary: 'Onramp transaction created',
    description:
      'Triggered when the `onramp.transaction.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(OnrampTransactionCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
