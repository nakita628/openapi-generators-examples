import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteMatchmakingConfigurationInputSchema,
  DeleteMatchmakingConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteMatchmakingConfigurationRouter = t.router({
  postXAmzTargetGameLiftDeleteMatchmakingConfiguration: t.procedure
    .input(DeleteMatchmakingConfigurationInputSchema)
    .output(DeleteMatchmakingConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
