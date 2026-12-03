import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEndpointRequestSchema, CreateEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsCreateEndpointRouter = t.router({
  postXAmzTargetAWSEventsCreateEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
