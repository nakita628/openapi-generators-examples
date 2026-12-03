import { initTRPC, TRPCError } from '@trpc/server'
import { PayoutRequestSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const payoutsRouter = t.router({
  postPayouts: t.procedure
    .input(PayoutRequestSchema)
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
