import { os } from '@orpc/server'
import { OnrampTransactionFailedEventSchema } from '../components'

export const postOnrampTransactionFailed = os
  .route({
    method: 'POST',
    path: '/onrampTransactionFailed',
    tags: ['Onramp'],
    summary: 'Onramp transaction failed',
    description:
      'Triggered when the `onramp.transaction.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(OnrampTransactionFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
