import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEndpointRequestSchema, CreateEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127CreateEndpointRouter = t.router({
  postXAmzTargetComprehend20171127CreateEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
