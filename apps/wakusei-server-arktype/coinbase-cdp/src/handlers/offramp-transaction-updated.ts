import { os } from '@orpc/server'
import { OfframpTransactionUpdatedEventSchema } from '../components'

export const postOfframpTransactionUpdated = os
  .route({
    method: 'POST',
    path: '/offrampTransactionUpdated',
    tags: ['Onramp'],
    summary: 'Offramp transaction updated',
    description:
      'Triggered when the `offramp.transaction.updated` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(OfframpTransactionUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
