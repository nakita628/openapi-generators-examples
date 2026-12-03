import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDBClusterAutomatedBackupRouter = t.router({
  getActionDeleteDBClusterAutomatedBackup: t.procedure
    .input(
      z.object({
        DbClusterResourceId: z.string(),
        Action: z.literal('DeleteDBClusterAutomatedBackup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterAutomatedBackup: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteDBClusterAutomatedBackup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
