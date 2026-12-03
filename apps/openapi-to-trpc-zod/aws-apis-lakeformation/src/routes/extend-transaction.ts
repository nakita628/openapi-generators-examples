import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExtendTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const ExtendTransactionRouter = t.router({
  postExtendTransaction: t.procedure
    .input(
      z.object({
        TransactionId: z
          .string()
          .regex(/[\p{L}\p{N}\p{P}]*/u)
          .min(1)
          .max(255)
          .meta({ description: 'The transaction to extend.' })
          .exactOptional(),
      }),
    )
    .output(ExtendTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
