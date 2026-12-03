import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionPromoteReadReplicaRouter = t.router({
  getActionPromoteReadReplica: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        BackupRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        PreferredBackupWindow: v.optional(v.string()),
        Action: v.literal('PromoteReadReplica'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPromoteReadReplica: t.procedure
    .input(v.object({ Action: v.literal('PromoteReadReplica'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
