import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCustomRoutingEndpointGroupRequestSchema,
  CreateCustomRoutingEndpointGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroup: t.procedure
    .input(CreateCustomRoutingEndpointGroupRequestSchema)
    .output(CreateCustomRoutingEndpointGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
