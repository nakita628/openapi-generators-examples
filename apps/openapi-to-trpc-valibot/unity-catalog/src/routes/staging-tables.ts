import { initTRPC, TRPCError } from '@trpc/server'
import { CreateStagingTableSchema, StagingTableInfoSchema } from '../components'

const t = initTRPC.create()

export const stagingTablesRouter = t.router({
  postStagingTables: t.procedure
    .input(CreateStagingTableSchema)
    .output(StagingTableInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
