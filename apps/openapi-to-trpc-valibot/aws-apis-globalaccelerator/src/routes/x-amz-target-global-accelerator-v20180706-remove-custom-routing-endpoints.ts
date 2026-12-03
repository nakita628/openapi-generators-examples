import { initTRPC, TRPCError } from '@trpc/server'
import { RemoveCustomRoutingEndpointsRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpoints: t.procedure
    .input(RemoveCustomRoutingEndpointsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
