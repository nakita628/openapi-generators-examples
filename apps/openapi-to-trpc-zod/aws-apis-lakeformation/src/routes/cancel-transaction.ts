import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CancelTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const CancelTransactionRouter = t.router({
  postCancelTransaction: t.procedure
    .input(
      z.object({
        TransactionId: z
          .string()
          .regex(/[\p{L}\p{N}\p{P}]*/u)
          .min(1)
          .max(255)
          .meta({ description: 'The transaction to cancel.' }),
      }),
    )
    .output(CancelTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
