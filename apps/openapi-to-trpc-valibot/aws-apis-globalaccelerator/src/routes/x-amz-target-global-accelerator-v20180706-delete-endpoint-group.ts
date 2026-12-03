import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEndpointGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroup: t.procedure
    .input(DeleteEndpointGroupRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
