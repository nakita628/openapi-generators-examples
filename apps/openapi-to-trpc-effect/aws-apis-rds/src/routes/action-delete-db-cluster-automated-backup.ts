import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteDBClusterAutomatedBackupRouter = t.router({
  getActionDeleteDBClusterAutomatedBackup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DbClusterResourceId: Schema.String,
          Action: Schema.Literal('DeleteDBClusterAutomatedBackup'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterAutomatedBackup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteDBClusterAutomatedBackup'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
