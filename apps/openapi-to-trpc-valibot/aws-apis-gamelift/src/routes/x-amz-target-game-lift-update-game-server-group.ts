import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateGameServerGroupInputSchema, UpdateGameServerGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateGameServerGroupRouter = t.router({
  postXAmzTargetGameLiftUpdateGameServerGroup: t.procedure
    .input(UpdateGameServerGroupInputSchema)
    .output(UpdateGameServerGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
