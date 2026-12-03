import { initTRPC, TRPCError } from '@trpc/server'
import { DefendDisputeRequestSchema, DefendDisputeResponseSchema } from '../components'

const t = initTRPC.create()

export const defendDisputeRouter = t.router({
  postDefendDispute: t.procedure
    .input(DefendDisputeRequestSchema)
    .output(DefendDisputeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
