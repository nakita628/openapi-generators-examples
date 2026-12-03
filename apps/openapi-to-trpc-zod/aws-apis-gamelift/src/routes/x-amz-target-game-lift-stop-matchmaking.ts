import { initTRPC, TRPCError } from '@trpc/server'
import { StopMatchmakingInputSchema, StopMatchmakingOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftStopMatchmakingRouter = t.router({
  postXAmzTargetGameLiftStopMatchmaking: t.procedure
    .input(StopMatchmakingInputSchema)
    .output(StopMatchmakingOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
