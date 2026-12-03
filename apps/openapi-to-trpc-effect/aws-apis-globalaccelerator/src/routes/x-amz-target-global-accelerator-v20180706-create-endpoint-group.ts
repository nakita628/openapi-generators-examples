import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEndpointGroupRequestSchema, CreateEndpointGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEndpointGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateEndpointGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
