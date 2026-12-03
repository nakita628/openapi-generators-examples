import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTransactionsResponseSchema } from '../components'

export const postListTransactions = os
  .route({
    method: 'POST',
    path: '/ListTransactions',
    description:
      '<p>Returns metadata about transactions and their status. To prevent the response from growing indefinitely, only uncommitted transactions and those available for time-travel queries are returned.</p> <p>This operation can help you identify uncommitted transactions or to get information about transactions.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The catalog for which to list transactions. Defaults to the account ID of the caller.',
        })
        .exactOptional(),
      StatusFilter: z
        .enum(['ALL', 'COMPLETED', 'ACTIVE', 'COMMITTED', 'ABORTED'])
        .meta({
          description:
            ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
        })
        .exactOptional(),
    }),
  )
  .output(ListTransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
