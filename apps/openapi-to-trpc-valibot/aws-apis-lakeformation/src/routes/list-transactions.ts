import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTransactionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTransactionsRouter = t.router({
  postListTransactions: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CatalogId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The catalog for which to list transactions. Defaults to the account ID of the caller.',
            ),
          ),
          StatusFilter: v.pipe(
            v.picklist(['ALL', 'COMPLETED', 'ACTIVE', 'COMMITTED', 'ABORTED']),
            v.description(
              ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
            ),
          ),
        }),
      ),
    )
    .output(ListTransactionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
