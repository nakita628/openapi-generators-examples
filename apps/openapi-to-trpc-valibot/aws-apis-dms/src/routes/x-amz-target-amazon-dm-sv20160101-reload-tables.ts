import { initTRPC, TRPCError } from '@trpc/server'
import { ReloadTablesMessageSchema, ReloadTablesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ReloadTablesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ReloadTables: t.procedure
    .input(ReloadTablesMessageSchema)
    .output(ReloadTablesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
