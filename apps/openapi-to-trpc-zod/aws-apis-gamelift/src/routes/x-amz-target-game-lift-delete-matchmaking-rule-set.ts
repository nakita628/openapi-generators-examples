import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteMatchmakingRuleSetInputSchema,
  DeleteMatchmakingRuleSetOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteMatchmakingRuleSetRouter = t.router({
  postXAmzTargetGameLiftDeleteMatchmakingRuleSet: t.procedure
    .input(DeleteMatchmakingRuleSetInputSchema)
    .output(DeleteMatchmakingRuleSetOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
