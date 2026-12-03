import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommitTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const CommitTransactionRouter = t.router({
  postCommitTransaction: t.procedure
    .input(
      z.object({
        TransactionId: z
          .string()
          .regex(/[\p{L}\p{N}\p{P}]*/u)
          .min(1)
          .max(255)
          .meta({ description: 'The transaction to commit.' }),
      }),
    )
    .output(CommitTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
