import { initTRPC, TRPCError } from '@trpc/server'
import { ReversalRequestSchema, ReversalResponseSchema } from '../components'

const t = initTRPC.create()

export const reversalRouter = t.router({
  postReversal: t.procedure
    .input(ReversalRequestSchema)
    .output(ReversalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
