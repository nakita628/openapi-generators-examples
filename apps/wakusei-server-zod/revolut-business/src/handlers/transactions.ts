import { os } from '@orpc/server'
import * as z from 'zod'
import { TransactionTypeSchema, TransactionsSchema } from '../components'

export const getTransactions = os
  .route({
    method: 'GET',
    path: '/transactions',
    tags: ['Transactions'],
    summary: 'Retrieve a list of transactions',
    description:
      "Retrieve the historical transactions based on the provided query criteria.\n\nThe transactions are sorted by the `created_at` date in reverse chronological order, and they're **paginated**. \nThe maximum number of transactions returned per page is specified by the `count` parameter. \nTo get the next page of results, make a new request and use the `created_at` date from the last item of the previous page as the value for the `to` parameter.\n\n:::note\nThe API returns a maximum of 1,000 transactions per request.\n:::\n\nFor more details, see the guides: [Retrieve transactions](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-transactions).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Transactions | Read | `transactions:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
    successDescription: 'List of historical transactions retrieved',
  })
  .input(
    z.object({
      from: z.string().exactOptional(),
      to: z.string().default('the date-time at which the request is made').exactOptional(),
      account: z.uuid().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(1000),
        )
        .default(100)
        .exactOptional(),
      type: TransactionTypeSchema.exactOptional(),
      request_id: z
        .string()
        .meta({ examples: ['invoice00912345'] })
        .exactOptional(),
      state: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['created', 'pending', 'completed', 'declined', 'failed', 'reverted'])),
        )
        .exactOptional(),
    }),
  )
  .output(TransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
