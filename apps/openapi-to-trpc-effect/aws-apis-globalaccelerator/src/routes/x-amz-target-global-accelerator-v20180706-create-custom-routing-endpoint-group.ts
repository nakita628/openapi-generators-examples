import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCustomRoutingEndpointGroupRequestSchema,
  CreateCustomRoutingEndpointGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCustomRoutingEndpointGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCustomRoutingEndpointGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
