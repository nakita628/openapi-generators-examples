import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeclinedTransactionListSchema, DeclinedTransactionSchema } from '../components'

const t = initTRPC.create()

export const declinedTransactionsRouter = t.router({
  getDeclinedTransactions: t.procedure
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
            description: 'Filter Declined Transactions to ones belonging to the specified Account.',
          })
          .exactOptional(),
        'created_at.after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        route_id: z
          .string()
          .meta({
            description: 'Filter Declined Transactions to those belonging to the specified route.',
          })
          .exactOptional(),
      }),
    )
    .output(DeclinedTransactionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeclinedTransactionsDeclinedTransactionId: t.procedure
    .input(
      z.object({
        declined_transaction_id: z
          .string()
          .meta({ description: 'The identifier of the Declined Transaction.' }),
      }),
    )
    .output(DeclinedTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
