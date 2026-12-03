import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCustomRoutingEndpointGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroup: t.procedure
    .input(DeleteCustomRoutingEndpointGroupRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
