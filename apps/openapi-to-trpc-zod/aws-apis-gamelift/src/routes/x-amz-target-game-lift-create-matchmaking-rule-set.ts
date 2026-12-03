import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateMatchmakingRuleSetInputSchema,
  CreateMatchmakingRuleSetOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateMatchmakingRuleSetRouter = t.router({
  postXAmzTargetGameLiftCreateMatchmakingRuleSet: t.procedure
    .input(CreateMatchmakingRuleSetInputSchema)
    .output(CreateMatchmakingRuleSetOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
