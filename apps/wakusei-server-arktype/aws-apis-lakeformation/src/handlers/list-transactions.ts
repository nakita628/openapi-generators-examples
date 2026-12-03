import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The catalog for which to list transactions. Defaults to the account ID of the caller.',
        ),
      'StatusFilter?': type("'ALL' | 'COMPLETED' | 'ACTIVE' | 'COMMITTED' | 'ABORTED'").describe(
        ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
      ),
    }),
  )
  .output(ListTransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
