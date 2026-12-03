import { os } from '@orpc/server'
import { OfframpTransactionFailedEventSchema } from '../components'

export const postOfframpTransactionFailed = os
  .route({
    method: 'POST',
    path: '/offrampTransactionFailed',
    tags: ['Onramp'],
    summary: 'Offramp transaction failed',
    description:
      'Triggered when the `offramp.transaction.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(OfframpTransactionFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
