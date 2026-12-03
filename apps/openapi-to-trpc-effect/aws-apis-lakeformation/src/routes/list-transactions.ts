import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTransactionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTransactionsRouter = t.router({
  postListTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          CatalogId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'The catalog for which to list transactions. Defaults to the account ID of the caller.',
            }),
          ),
          StatusFilter: Schema.optionalKey(
            Schema.Literals(['ALL', 'COMPLETED', 'ACTIVE', 'COMMITTED', 'ABORTED']).annotate({
              description:
                ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTransactionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
