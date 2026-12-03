import { initTRPC, TRPCError } from '@trpc/server'
import { RemoveEndpointsRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706RemoveEndpointsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706RemoveEndpoints: t.procedure
    .input(RemoveEndpointsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
