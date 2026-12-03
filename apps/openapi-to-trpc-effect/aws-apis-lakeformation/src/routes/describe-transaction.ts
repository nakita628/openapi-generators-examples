import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeTransactionRouter = t.router({
  postDescribeTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TransactionId: Schema.String.check(
            Schema.isPattern(/[\p{L}\p{N}\p{P}]*/u),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The transaction for which to return status.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeTransactionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
