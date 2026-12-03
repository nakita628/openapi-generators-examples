import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddEndpointsRequestSchema, AddEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706AddEndpointsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706AddEndpoints: t.procedure
    .input(Schema.toStandardSchemaV1(AddEndpointsRequestSchema))
    .output(Schema.toStandardSchemaV1(AddEndpointsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
