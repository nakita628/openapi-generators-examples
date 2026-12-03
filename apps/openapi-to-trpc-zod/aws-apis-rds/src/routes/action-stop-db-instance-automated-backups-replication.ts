import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionStopDBInstanceAutomatedBackupsReplicationRouter = t.router({
  getActionStopDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      z.object({
        SourceDBInstanceArn: z.string(),
        Action: z.literal('StopDBInstanceAutomatedBackupsReplication'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      z.object({
        Action: z.literal('StopDBInstanceAutomatedBackupsReplication'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
