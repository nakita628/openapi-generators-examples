import { os } from '@orpc/server'
import * as v from 'valibot'
import { PendingTransactionListSchema, PendingTransactionSchema } from '../components'

export const getPendingTransactions = os
  .route({
    method: 'GET',
    path: '/pending_transactions',
    summary: 'List Pending Transactions',
    successDescription: 'Pending Transaction List',
  })
  .input(
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
      ),
      account_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter pending transactions to those belonging to the specified Account.'),
        ),
      ),
      route_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter pending transactions to those belonging to the specified Route.'),
        ),
      ),
      source_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter pending transactions to those caused by the specified source.'),
        ),
      ),
      'status.in': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['pending', 'complete'])),
          ),
          v.description(
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          ),
        ),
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
    v.object({
      pending_transaction_id: v.pipe(
        v.string(),
        v.description('The identifier of the Pending Transaction.'),
      ),
    }),
  )
  .output(PendingTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
