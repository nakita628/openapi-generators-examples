import { initTRPC, TRPCError } from '@trpc/server'
import { ResumeGameServerGroupInputSchema, ResumeGameServerGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftResumeGameServerGroupRouter = t.router({
  postXAmzTargetGameLiftResumeGameServerGroup: t.procedure
    .input(ResumeGameServerGroupInputSchema)
    .output(ResumeGameServerGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
