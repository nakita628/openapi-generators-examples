import { os } from '@orpc/server'
import { OfframpTransactionCreatedEventSchema } from '../components'

export const postOfframpTransactionCreated = os
  .route({
    method: 'POST',
    path: '/offrampTransactionCreated',
    tags: ['Onramp'],
    summary: 'Offramp transaction created',
    description:
      'Triggered when the `offramp.transaction.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(OfframpTransactionCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
