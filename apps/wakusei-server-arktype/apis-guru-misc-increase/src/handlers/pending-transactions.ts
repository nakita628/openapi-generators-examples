import { os } from '@orpc/server'
import { type } from 'arktype'
import { PendingTransactionListSchema, PendingTransactionSchema } from '../components'

export const getPendingTransactions = os
  .route({
    method: 'GET',
    path: '/pending_transactions',
    summary: 'List Pending Transactions',
    successDescription: 'Pending Transaction List',
  })
  .input(
    type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'account_id?': type('string').describe(
        'Filter pending transactions to those belonging to the specified Account.',
      ),
      'route_id?': type('string').describe(
        'Filter pending transactions to those belonging to the specified Route.',
      ),
      'source_id?': type('string').describe(
        'Filter pending transactions to those caused by the specified source.',
      ),
      'status.in?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pending' | 'complete'").array(),
        )
        .describe(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
    }),
  )
  .output(PendingTransactionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPendingTransactionsPendingTransactionId = os
  .route({
    method: 'GET',
    path: '/pending_transactions/{pending_transaction_id}',
    summary: 'Retrieve a Pending Transaction',
    successDescription: 'Pending Transaction',
  })
  .input(
    type({
      pending_transaction_id: type('string').describe('The identifier of the Pending Transaction.'),
    }),
  )
  .output(PendingTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
