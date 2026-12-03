import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionRouter = t.router({
  getTransactionId: t.procedure
    .input(z.object({ id: z.string(), id_type: z.literal('request_id').exactOptional() }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
