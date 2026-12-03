import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PendingTransactionListSchema, PendingTransactionSchema } from '../components'

const t = initTRPC.create()

export const pendingTransactionsRouter = t.router({
  getPendingTransactions: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
          account_id: v.pipe(
            v.string(),
            v.description(
              'Filter pending transactions to those belonging to the specified Account.',
            ),
          ),
          route_id: v.pipe(
            v.string(),
            v.description('Filter pending transactions to those belonging to the specified Route.'),
          ),
          source_id: v.pipe(
            v.string(),
            v.description('Filter pending transactions to those caused by the specified source.'),
          ),
          'status.in': v.pipe(
            v.array(v.picklist(['pending', 'complete'])),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        }),
      ),
    )
    .output(PendingTransactionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPendingTransactionsPendingTransactionId: t.procedure
    .input(
      v.object({
        pending_transaction_id: v.pipe(
          v.string(),
          v.description('The identifier of the Pending Transaction.'),
        ),
      }),
    )
    .output(PendingTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
