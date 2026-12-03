import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEndpointMessageSchema, DeleteEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteEndpointRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEndpointMessageSchema))
    .output(Schema.toStandardSchemaV1(DeleteEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
