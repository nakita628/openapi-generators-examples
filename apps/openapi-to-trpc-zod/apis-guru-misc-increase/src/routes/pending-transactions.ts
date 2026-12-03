import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PendingTransactionListSchema, PendingTransactionSchema } from '../components'

const t = initTRPC.create()

export const pendingTransactionsRouter = t.router({
  getPendingTransactions: t.procedure
    .input(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .int()
          .min(0)
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        account_id: z
          .string()
          .meta({
            description: 'Filter pending transactions to those belonging to the specified Account.',
          })
          .exactOptional(),
        route_id: z
          .string()
          .meta({
            description: 'Filter pending transactions to those belonging to the specified Route.',
          })
          .exactOptional(),
        source_id: z
          .string()
          .meta({
            description: 'Filter pending transactions to those caused by the specified source.',
          })
          .exactOptional(),
        'status.in': z
          .array(z.enum(['pending', 'complete']))
          .meta({
            description:
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          })
          .exactOptional(),
      }),
    )
    .output(PendingTransactionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPendingTransactionsPendingTransactionId: t.procedure
    .input(
      z.object({
        pending_transaction_id: z
          .string()
          .meta({ description: 'The identifier of the Pending Transaction.' }),
      }),
    )
    .output(PendingTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
