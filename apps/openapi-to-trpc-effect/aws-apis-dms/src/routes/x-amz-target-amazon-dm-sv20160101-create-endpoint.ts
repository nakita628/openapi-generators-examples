import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEndpointMessageSchema, CreateEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101CreateEndpointRouter = t.router({
  postXAmzTargetAmazonDMSv20160101CreateEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEndpointMessageSchema))
    .output(Schema.toStandardSchemaV1(CreateEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
