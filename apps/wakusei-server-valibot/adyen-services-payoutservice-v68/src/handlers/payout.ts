import { os } from '@orpc/server'
import { PayoutRequestSchema, PayoutResponseSchema } from '../components'

export const postPayout = os
  .route({
    method: 'POST',
    path: '/payout',
    tags: ['Instant payouts'],
    summary: 'Make an instant card payout',
    description:
      "> This endpoint is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the POST [/transfers](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers) endpoint instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nWith this call, you can pay out to your customers, and funds will be made available within 30 minutes on the cardholder's bank account (this is dependent on whether the issuer supports this functionality). Instant card payouts are only supported for Visa and Mastercard cards.",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(PayoutRequestSchema)
  .output(PayoutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
