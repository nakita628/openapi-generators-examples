import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StartTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const StartTransactionRouter = t.router({
  postStartTransaction: t.procedure
    .input(
      z.object({
        TransactionType: z
          .enum(['READ_AND_WRITE', 'READ_ONLY'])
          .meta({
            description:
              'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
          })
          .exactOptional(),
      }),
    )
    .output(StartTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
