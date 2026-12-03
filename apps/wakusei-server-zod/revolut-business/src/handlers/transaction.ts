import { os } from '@orpc/server'
import * as z from 'zod'
import { TransactionSchema } from '../components'

export const getTransactionId = os
  .route({
    method: 'GET',
    path: '/transaction/{id}',
    tags: ['Transactions'],
    summary: 'Retrieve a transaction',
    description:
      "Retrieve the details of a specific transaction by the transaction's ID.\nThe details can include, for example, cardholder details for card payments.\n\n:::tip [Retrieve by request_id instead]\nAlternatively, you can retrieve a transaction by the **request ID** that was provided for this transaction at the time of its creation, for example, when you [created a payment](https://developer.revolut.com/docs/api/business#create-payment).\n\nTo do that, use the `GET /transactions` endpoint to [retrieve a list of transactions](https://developer.revolut.com/docs/api/business#get-transactions) and provide the `request_id` and appropriate `from`/`to` values as filters.\n:::\n\nFor more details, see the guides: [Retrieve transactions](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-transactions).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Transactions | Read | `transactions:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
    successDescription: 'The information about a specific transaction',
  })
  .input(z.object({ id: z.string(), id_type: z.literal('request_id').exactOptional() }))
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
