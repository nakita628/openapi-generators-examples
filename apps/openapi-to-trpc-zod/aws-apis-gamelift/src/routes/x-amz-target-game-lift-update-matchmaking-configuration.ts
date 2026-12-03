import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateMatchmakingConfigurationInputSchema,
  UpdateMatchmakingConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateMatchmakingConfigurationRouter = t.router({
  postXAmzTargetGameLiftUpdateMatchmakingConfiguration: t.procedure
    .input(UpdateMatchmakingConfigurationInputSchema)
    .output(UpdateMatchmakingConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
