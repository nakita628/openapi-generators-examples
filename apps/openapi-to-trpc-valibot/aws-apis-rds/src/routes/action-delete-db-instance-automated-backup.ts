import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteDBInstanceAutomatedBackupRouter = t.router({
  getActionDeleteDBInstanceAutomatedBackup: t.procedure
    .input(
      v.object({
        DbiResourceId: v.optional(v.string()),
        DBInstanceAutomatedBackupsArn: v.optional(v.string()),
        Action: v.literal('DeleteDBInstanceAutomatedBackup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBInstanceAutomatedBackup: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteDBInstanceAutomatedBackup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
