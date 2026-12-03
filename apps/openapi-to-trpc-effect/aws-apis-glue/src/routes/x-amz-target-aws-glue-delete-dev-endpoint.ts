import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDevEndpointRequestSchema, DeleteDevEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteDevEndpointRouter = t.router({
  postXAmzTargetAWSGlueDeleteDevEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDevEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDevEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
