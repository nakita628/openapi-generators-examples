import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAgentRequestSchema, DeleteAgentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDeleteAgentRouter = t.router({
  postXAmzTargetFmrsServiceDeleteAgent: t.procedure
    .input(DeleteAgentRequestSchema)
    .output(DeleteAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
