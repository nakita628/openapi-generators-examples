import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PendingTransactionListSchema, PendingTransactionSchema } from '../components'

const t = initTRPC.create()

export const pendingTransactionsRouter = t.router({
  getPendingTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            }),
          ),
          account_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter pending transactions to those belonging to the specified Account.',
            }),
          ),
          route_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter pending transactions to those belonging to the specified Route.',
            }),
          ),
          source_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter pending transactions to those caused by the specified source.',
            }),
          ),
          'status.in': Schema.optionalKey(
            Schema.Array(Schema.Literals(['pending', 'complete'])).annotate({
              description:
                'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PendingTransactionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPendingTransactionsPendingTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pending_transaction_id: Schema.String.annotate({
            description: 'The identifier of the Pending Transaction.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PendingTransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
