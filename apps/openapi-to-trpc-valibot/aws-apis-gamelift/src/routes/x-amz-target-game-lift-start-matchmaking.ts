import { initTRPC, TRPCError } from '@trpc/server'
import { StartMatchmakingInputSchema, StartMatchmakingOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftStartMatchmakingRouter = t.router({
  postXAmzTargetGameLiftStartMatchmaking: t.procedure
    .input(StartMatchmakingInputSchema)
    .output(StartMatchmakingOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
