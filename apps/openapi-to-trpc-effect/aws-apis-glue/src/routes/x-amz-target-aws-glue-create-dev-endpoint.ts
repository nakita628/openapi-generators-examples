import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDevEndpointRequestSchema, CreateDevEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateDevEndpointRouter = t.router({
  postXAmzTargetAWSGlueCreateDevEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDevEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDevEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
