import { initTRPC, TRPCError } from '@trpc/server'
import { DeregisterComputeInputSchema, DeregisterComputeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeregisterComputeRouter = t.router({
  postXAmzTargetGameLiftDeregisterCompute: t.procedure
    .input(DeregisterComputeInputSchema)
    .output(DeregisterComputeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
