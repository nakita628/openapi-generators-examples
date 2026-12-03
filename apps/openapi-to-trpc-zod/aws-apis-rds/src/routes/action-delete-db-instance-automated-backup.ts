import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDBInstanceAutomatedBackupRouter = t.router({
  getActionDeleteDBInstanceAutomatedBackup: t.procedure
    .input(
      z.object({
        DbiResourceId: z.string().exactOptional(),
        DBInstanceAutomatedBackupsArn: z.string().exactOptional(),
        Action: z.literal('DeleteDBInstanceAutomatedBackup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBInstanceAutomatedBackup: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteDBInstanceAutomatedBackup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
