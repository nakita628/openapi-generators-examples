import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteCustomRoutingEndpointGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCustomRoutingEndpointGroupRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
