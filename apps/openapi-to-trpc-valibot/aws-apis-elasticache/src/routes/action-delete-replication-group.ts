import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteReplicationGroupRouter = t.router({
  getActionDeleteReplicationGroup: t.procedure
    .input(
      v.object({
        ReplicationGroupId: v.string(),
        RetainPrimaryCluster: v.optional(v.boolean()),
        FinalSnapshotIdentifier: v.optional(v.string()),
        Action: v.literal('DeleteReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteReplicationGroup: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteReplicationGroup'), Version: v.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
