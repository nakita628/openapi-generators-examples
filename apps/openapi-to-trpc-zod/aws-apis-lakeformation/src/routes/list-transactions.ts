import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTransactionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTransactionsRouter = t.router({
  postListTransactions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
