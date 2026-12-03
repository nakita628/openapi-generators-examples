import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionStopDBInstanceAutomatedBackupsReplicationRouter = t.router({
  getActionStopDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      v.object({
        SourceDBInstanceArn: v.string(),
        Action: v.literal('StopDBInstanceAutomatedBackupsReplication'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      v.object({
        Action: v.literal('StopDBInstanceAutomatedBackupsReplication'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
