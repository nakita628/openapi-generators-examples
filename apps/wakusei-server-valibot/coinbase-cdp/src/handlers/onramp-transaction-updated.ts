import { os } from '@orpc/server'
import { OnrampTransactionUpdatedEventSchema } from '../components'

export const postOnrampTransactionUpdated = os
  .route({
    method: 'POST',
    path: '/onrampTransactionUpdated',
    tags: ['Onramp'],
    summary: 'Onramp transaction updated',
    description:
      'Triggered when the `onramp.transaction.updated` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(OnrampTransactionUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
