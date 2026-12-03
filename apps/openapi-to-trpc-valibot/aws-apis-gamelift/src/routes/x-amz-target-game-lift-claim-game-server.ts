import { initTRPC, TRPCError } from '@trpc/server'
import { ClaimGameServerInputSchema, ClaimGameServerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftClaimGameServerRouter = t.router({
  postXAmzTargetGameLiftClaimGameServer: t.procedure
    .input(ClaimGameServerInputSchema)
    .output(ClaimGameServerOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
