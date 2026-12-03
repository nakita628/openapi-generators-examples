import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModifyEndpointMessageSchema, ModifyEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ModifyEndpointRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ModifyEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyEndpointMessageSchema))
    .output(Schema.toStandardSchemaV1(ModifyEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
