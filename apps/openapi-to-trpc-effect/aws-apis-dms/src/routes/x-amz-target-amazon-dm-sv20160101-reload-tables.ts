import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReloadTablesMessageSchema, ReloadTablesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ReloadTablesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ReloadTables: t.procedure
    .input(Schema.toStandardSchemaV1(ReloadTablesMessageSchema))
    .output(Schema.toStandardSchemaV1(ReloadTablesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
