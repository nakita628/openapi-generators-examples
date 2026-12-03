import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDevEndpointRequestSchema, UpdateDevEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateDevEndpointRouter = t.router({
  postXAmzTargetAWSGlueUpdateDevEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDevEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDevEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
