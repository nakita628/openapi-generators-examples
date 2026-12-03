import { initTRPC, TRPCError } from '@trpc/server'
import { RefreshSchemasMessageSchema, RefreshSchemasResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101RefreshSchemasRouter = t.router({
  postXAmzTargetAmazonDMSv20160101RefreshSchemas: t.procedure
    .input(RefreshSchemasMessageSchema)
    .output(RefreshSchemasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
