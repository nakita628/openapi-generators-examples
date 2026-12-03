import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateEndpointGroupRequestSchema, UpdateEndpointGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEndpointGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateEndpointGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
