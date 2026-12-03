import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEndpointGroupRequestSchema, CreateEndpointGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroup: t.procedure
    .input(CreateEndpointGroupRequestSchema)
    .output(CreateEndpointGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
