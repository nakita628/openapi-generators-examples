import { os } from '@orpc/server'
import { OnrampTransactionSuccessEventSchema } from '../components'

export const postOnrampTransactionSuccess = os
  .route({
    method: 'POST',
    path: '/onrampTransactionSuccess',
    tags: ['Onramp'],
    summary: 'Onramp transaction succeeded',
    description:
      'Triggered when the `onramp.transaction.success` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(OnrampTransactionSuccessEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
