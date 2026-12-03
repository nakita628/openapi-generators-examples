import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeTransactionRouter = t.router({
  postDescribeTransaction: t.procedure
    .input(
      v.object({
        TransactionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\p{L}\p{N}\p{P}]*/u),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The transaction for which to return status.'),
        ),
      }),
    )
    .output(DescribeTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
