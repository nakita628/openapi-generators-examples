import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RefreshSchemasMessageSchema, RefreshSchemasResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101RefreshSchemasRouter = t.router({
  postXAmzTargetAmazonDMSv20160101RefreshSchemas: t.procedure
    .input(Schema.toStandardSchemaV1(RefreshSchemasMessageSchema))
    .output(Schema.toStandardSchemaV1(RefreshSchemasResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
