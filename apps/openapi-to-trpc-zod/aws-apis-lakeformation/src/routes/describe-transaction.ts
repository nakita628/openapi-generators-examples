import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeTransactionRouter = t.router({
  postDescribeTransaction: t.procedure
    .input(
      z.object({
        TransactionId: z
          .string()
          .regex(/[\p{L}\p{N}\p{P}]*/u)
          .min(1)
          .max(255)
          .meta({ description: 'The transaction for which to return status.' }),
      }),
    )
    .output(DescribeTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
