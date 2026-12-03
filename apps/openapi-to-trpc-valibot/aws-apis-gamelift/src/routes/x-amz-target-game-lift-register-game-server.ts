import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterGameServerInputSchema, RegisterGameServerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftRegisterGameServerRouter = t.router({
  postXAmzTargetGameLiftRegisterGameServer: t.procedure
    .input(RegisterGameServerInputSchema)
    .output(RegisterGameServerOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
