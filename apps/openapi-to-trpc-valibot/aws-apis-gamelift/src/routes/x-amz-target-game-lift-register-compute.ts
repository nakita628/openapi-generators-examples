import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterComputeInputSchema, RegisterComputeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftRegisterComputeRouter = t.router({
  postXAmzTargetGameLiftRegisterCompute: t.procedure
    .input(RegisterComputeInputSchema)
    .output(RegisterComputeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
