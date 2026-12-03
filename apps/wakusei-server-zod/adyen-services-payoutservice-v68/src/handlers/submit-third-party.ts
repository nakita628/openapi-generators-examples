import { os } from '@orpc/server'
import { SubmitRequestSchema, SubmitResponseSchema } from '../components'

export const postSubmitThirdParty = os
  .route({
    method: 'POST',
    path: '/submitThirdParty',
    tags: ['Initialization'],
    summary: 'Submit a payout',
    description:
      '> This endpoint is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the POST [/transfers](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers) endpoint instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nSubmits a payout using the previously stored payment details. To store payment details, use the `/storeDetail` API call.\n\nThe submitted payout must be confirmed or declined either by a reviewer or via `/confirmThirdParty` or `/declineThirdParty` calls.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(SubmitRequestSchema)
  .output(SubmitResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
