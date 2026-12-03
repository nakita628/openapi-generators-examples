import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteDBInstanceAutomatedBackupRouter = t.router({
  getActionDeleteDBInstanceAutomatedBackup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DbiResourceId: Schema.optionalKey(Schema.String),
          DBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DeleteDBInstanceAutomatedBackup'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBInstanceAutomatedBackup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteDBInstanceAutomatedBackup'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
