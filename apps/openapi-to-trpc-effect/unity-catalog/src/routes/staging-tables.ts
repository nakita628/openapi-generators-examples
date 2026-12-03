import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateStagingTableSchema, StagingTableInfoSchema } from '../components'

const t = initTRPC.create()

export const stagingTablesRouter = t.router({
  postStagingTables: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStagingTableSchema))
    .output(Schema.toStandardSchemaV1(StagingTableInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
