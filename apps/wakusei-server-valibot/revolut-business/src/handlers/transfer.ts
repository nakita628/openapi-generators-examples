import { os } from '@orpc/server'
import { TransferRequestSchema, TransferResponseSchema } from '../components'

export const postTransfer = os
  .route({
    method: 'POST',
    path: '/transfer',
    tags: ['Transfers'],
    summary: 'Move money between your accounts',
    description:
      'Move money between the Revolut accounts of the business in the same currency.\n\nThe resulting transaction has the type `transfer`.\n\nFor more information, see the guides: [Send money](https://developer.revolut.com/docs/guides/manage-accounts/transfers/send-money).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Transfers | Write | `transfers:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'The information about the transfer created',
  })
  .input(TransferRequestSchema)
  .output(TransferResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
