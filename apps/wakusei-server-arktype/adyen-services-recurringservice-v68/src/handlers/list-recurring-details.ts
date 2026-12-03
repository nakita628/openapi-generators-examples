import { os } from '@orpc/server'
import { RecurringDetailsRequestSchema, RecurringDetailsResultSchema } from '../components'

export const postListRecurringDetails = os
  .route({
    method: 'POST',
    path: '/listRecurringDetails',
    tags: ['General'],
    summary: 'Get stored payment details',
    description:
      'Lists the stored payment details for a shopper, if there are any available. The recurring detail ID can be used with a regular authorisation request to charge the shopper. A summary of the payment detail is returned for presentation to the shopper.\n\nFor more information, refer to [Retrieve stored details](https://docs.adyen.com/classic-integration/recurring-payments/retrieve-stored-details/).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(RecurringDetailsRequestSchema)
  .output(RecurringDetailsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
