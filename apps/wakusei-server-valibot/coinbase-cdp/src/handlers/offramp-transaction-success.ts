import { os } from '@orpc/server'
import { OfframpTransactionSuccessEventSchema } from '../components'

export const postOfframpTransactionSuccess = os
  .route({
    method: 'POST',
    path: '/offrampTransactionSuccess',
    tags: ['Onramp'],
    summary: 'Offramp transaction succeeded',
    description:
      'Triggered when the `offramp.transaction.success` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(OfframpTransactionSuccessEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
