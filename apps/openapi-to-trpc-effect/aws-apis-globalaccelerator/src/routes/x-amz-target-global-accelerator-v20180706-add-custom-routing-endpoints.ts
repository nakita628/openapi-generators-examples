import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddCustomRoutingEndpointsRequestSchema,
  AddCustomRoutingEndpointsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpoints: t.procedure
    .input(Schema.toStandardSchemaV1(AddCustomRoutingEndpointsRequestSchema))
    .output(Schema.toStandardSchemaV1(AddCustomRoutingEndpointsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
