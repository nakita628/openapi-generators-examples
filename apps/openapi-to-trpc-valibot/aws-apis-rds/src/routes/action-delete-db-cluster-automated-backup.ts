import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteDBClusterAutomatedBackupRouter = t.router({
  getActionDeleteDBClusterAutomatedBackup: t.procedure
    .input(
      v.object({
        DbClusterResourceId: v.string(),
        Action: v.literal('DeleteDBClusterAutomatedBackup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterAutomatedBackup: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteDBClusterAutomatedBackup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
