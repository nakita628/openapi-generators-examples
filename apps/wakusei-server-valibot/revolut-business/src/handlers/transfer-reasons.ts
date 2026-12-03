import { os } from '@orpc/server'
import { TransferReasonsSchema } from '../components'

export const getTransferReasons = os
  .route({
    method: 'GET',
    path: '/transfer-reasons',
    tags: ['Transfers', 'Payout links'],
    summary: 'Get transfer reasons',
    description:
      'In order to initiate a transfer in certain currencies and countries, you must provide a transfer reason. \nWith this endpoint you can retrieve all transfer reasons available to your business account per country and currency.\n\nAfter you retrieve the results, use the appropriate reason code in the `transfer_reason_code` field when [making a transfer to a counterparty](https://developer.revolut.com/docs/api/business#create-payment) or [creating a payout link](https://developer.revolut.com/docs/api/business#create-payout-link).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Transfer reasons | Read | `transfer-reasons:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'List of transfer reasons',
  })
  .output(TransferReasonsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
