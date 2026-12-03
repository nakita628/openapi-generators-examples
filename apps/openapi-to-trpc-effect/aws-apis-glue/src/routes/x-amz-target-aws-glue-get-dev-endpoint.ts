import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDevEndpointRequestSchema, GetDevEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDevEndpointRouter = t.router({
  postXAmzTargetAWSGlueGetDevEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(GetDevEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDevEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
