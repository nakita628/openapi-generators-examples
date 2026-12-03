import { initTRPC, TRPCError } from '@trpc/server'
import {
  SuspendGameServerGroupInputSchema,
  SuspendGameServerGroupOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftSuspendGameServerGroupRouter = t.router({
  postXAmzTargetGameLiftSuspendGameServerGroup: t.procedure
    .input(SuspendGameServerGroupInputSchema)
    .output(SuspendGameServerGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
