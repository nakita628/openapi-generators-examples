import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateGameServerInputSchema, UpdateGameServerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateGameServerRouter = t.router({
  postXAmzTargetGameLiftUpdateGameServer: t.procedure
    .input(UpdateGameServerInputSchema)
    .output(UpdateGameServerOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
