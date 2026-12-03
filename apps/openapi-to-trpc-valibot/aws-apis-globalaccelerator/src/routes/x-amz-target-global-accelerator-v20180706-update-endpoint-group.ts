import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateEndpointGroupRequestSchema, UpdateEndpointGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroup: t.procedure
    .input(UpdateEndpointGroupRequestSchema)
    .output(UpdateEndpointGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
